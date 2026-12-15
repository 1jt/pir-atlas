"""Run with Python 3.9+ from any directory. No third-party dependencies."""
from pathlib import Path


def public_fields():
    """The publication format is an allowlist. Additional source fields stay private."""
    required = ("id", "n", "title", "y", "v", "g", "s", "how", "cost",
                "url", "links", "tags", "main")
    optional = ("alias", "adj", "status", "version", "more")
    return required, optional


def validate(files):
    """Check the site's data and references without running JavaScript or using the network."""
    import ast
    import json
    import re
    from urllib.parse import unquote, urlsplit

    def require(ok, message):
        if not ok:
            raise ValueError(message)

    def check_text(text, location):
        # Decode URL escapes too. Technical terms about client storage are allowed.
        text = unquote(text)
        path = (r"(?:file\s*:/|(?<![a-z0-9])[a-z]:[\\/]|(?:^|[\s'\"(=])(?:\.\.[\\/]|"
                r"~[\\/]|[\\/](?:Users|home|private|mnt|tmp)[\\/]|\\\\[\w.-]+\\)|"
                r"\.local\b|本地\s*(?:PDF|原文|相对路径|早期稿|版本实验|稿题名)|"
                r"(?<![\w.])(?:localhost|127\.0\.0\.1)(?=[:/]))")
        require(not re.search(path, text, re.I | re.M), f"{location} 含本机路径或私有入口")
        require(not re.search(r"\b(?:github_pat_|gh[pousr]_)[A-Za-z0-9_]{20,}", text),
                f"{location} 可能含访问令牌")

    def check_url(url, location):
        parsed = urlsplit(url)
        require(parsed.scheme == "https" and parsed.hostname and not parsed.username
                and not parsed.password and "." in parsed.hostname
                and not re.search(r"[\\\s<>\"'@]", url),
                f"{location} 需要不含凭据的 HTTPS 网址")

    for name in ("index.html", "styles.css", "papers.js", "app.js", "atlas.js", "atlas.css", "library.css", "primer.js", "primer.css", "flow.js", "flow.css"):
        require(files.get(name, "").strip(), f"{name} 缺失或为空")
        check_text(files[name], name)

    html, app, source = files["index.html"], files["app.js"], files["papers.js"].strip()
    for name in ("styles.css", "library.css", "atlas.css", "primer.css", "flow.css"):
        require(f'<link rel="stylesheet" href="{name}">' in html, f"缺少样式表 {name}")
    scripts = re.findall(r'<script\s+src="([^"]+)"\s*></script>', html)
    require(scripts == ["papers.js", "atlas.js", "primer.js", "flow.js", "app.js"], "脚本缺失或加载顺序有误")
    require(html.index('id="main"') < html.index('src="papers.js"'), "主内容区应先于脚本加载")
    require(not re.search(r"\bconst\s+D\s*=", app), "应用脚本中残留了另一份数据")
    require(source.startswith("const D = [") and source.endswith("];"), "papers.js 格式有误")
    papers = json.loads(source[len("const D = "):-1])
    require(isinstance(papers, list) and papers, "论文数组为空")
    required, optional = public_fields()
    seen = set()
    titles = set()
    urls = set()
    for p in papers:
        require(isinstance(p, dict) and not (set(required) - p.keys()), "论文缺少必填字段")
        i = p["id"]
        require(type(i) is int and i > 0 and i not in seen, "论文编号重复或无效")
        require(not p.keys() - set(required + optional), f"论文 {i} 含非公开字段")
        require(type(p["y"]) is int and 1900 <= p["y"] <= 2100, f"论文 {i} 年份无效")
        require(p["g"] in ("scan", "prep", "theory", "multi", "batch", "verify", "app"),
                f"论文 {i} 分组无效")
        require(type(p["main"]) is bool and type(p.get("adj", False)) is bool,
                f"论文 {i} 的收录标记无效")
        require(isinstance(p["links"], list) and isinstance(p["tags"], list)
                and all(isinstance(t, str) and t.strip() for t in p["tags"]),
                f"论文 {i} 的标签或关联列表无效")
        for k in p.keys() - {"id", "y", "main", "adj", "tags", "links"}:
            require(isinstance(p[k], str) and p[k].strip(), f"论文 {i} 的 {k} 为空")
            if k in ("url", "more"):
                check_url(p[k], f"论文 {i}")
        check_text(json.dumps(p, ensure_ascii=False), f"论文 {i}")
        title = " ".join(p["title"].casefold().split())
        require(title not in titles and p["url"] not in urls, f"论文 {i} 与已有题名或网址重复")
        seen.add(i)
        titles.add(title)
        urls.add(p["url"])

    # The timeline is a selection. Each row has one slot per year from 2018
    # and a single, shared slot for all earlier work.
    atlas = files["atlas.js"]
    rows = ast.literal_eval(atlas.split("const fields = ", 1)[1].split(";", 1)[0])
    topics = json.JSONDecoder().raw_decode(atlas.split("const frontier = ", 1)[1])[0]
    records = {p["id"]: p for p in papers}
    groups = sorted({p["g"] for p in papers})
    require(sorted(row[0] for row in rows) == groups, "年表研究方向缺失或重复")
    require(sorted(t["g"] for t in topics) == groups, "研究进展方向缺失或重复")
    for group, _, _, _, _, cells in rows:
        years = []
        for i, caption in cells:
            require(i in seen and records[i]["g"] == group and caption.strip(),
                    f"年表 {group} 的节点 {i} 未正确关联")
            years.append(max(2017, records[i]["y"]))
        require(years and years == sorted(set(years)), f"年表 {group} 列重复或顺序有误")
    for entry in topics:
        group = entry["g"]
        ids = [s["id"] for s in entry["steps"]]
        require(len(ids) == len(set(ids)) == 3 and all(
            i in seen and records[i]["g"] == group for i in ids),
            f"研究进展 {group} 需要三篇不同的同方向论文")
        require(all(entry[k].strip() for k in ("title", "summary", "limit"))
                and all(s["note"].strip() for s in entry["steps"]),
                f"研究进展 {group} 缺少解读")

    edges = 0
    for p in papers:
        i, neighbors = p["id"], set()
        for edge in p["links"]:
            require(isinstance(edge, list) and len(edge) == 3, f"论文 {i} 的关联格式有误")
            other, kind, reason = edge
            require(type(other) is int and other in seen and other != i and other not in neighbors,
                    f"论文 {i} 有重复、失效或指向自身的关联")
            require(kind in ("借鉴", "改进", "对照") and isinstance(reason, str) and reason.strip(),
                    f"论文 {i} 的关联说明缺失或类型无效")
            neighbors.add(other)
            edges += 1
    return len(seen), edges


if __name__ == "__main__":
    root = Path(__file__).resolve().parent
    files = {name: (root / name).read_text(encoding="utf-8-sig")
             for name in ("index.html", "styles.css", "papers.js", "app.js", "atlas.js", "atlas.css", "library.css", "primer.js", "primer.css", "flow.js", "flow.css")}
    count, edges = validate(files)
    print(f"检查通过，共 {count} 篇论文、{edges} 条关联。")
