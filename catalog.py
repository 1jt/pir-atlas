"""Render a GitHub-readable bibliography from the same records as the website."""
from pathlib import Path
from html import escape
import json
from validate import validate

root = Path(__file__).resolve().parent
groups = dict(scan="单服务器与同态加密", prep="预处理与更新", theory="理论构造与下界",
              multi="多服务器与容错", batch="关键词与批量", verify="验证与恶意安全", app="应用与扩展")


def safe(text):
    return escape(text, quote=False).replace("|", "&#124;").replace("\n", " ")


def main():
    files = {name: (root / name).read_text(encoding="utf-8-sig")
             for name in ("index.html", "styles.css", "papers.js", "app.js", "atlas.js", "atlas.css", "library.css", "primer.js", "primer.css", "flow.js", "flow.css")}
    count, _ = validate(files)
    records = json.loads(files["papers.js"].strip()[len("const D = "):-1])
    lines = ["# PIR 论文目录", "", "[项目首页](README.md)", "",
             f"共 {count} 条记录。点击论文题名查看来源。各项性能沿用原文的实验条件，"
             "请先核对数据库大小、硬件和安全模型。", ""]
    for title in groups.values():
        lines.append(f"- [{title}](#{title})")
    for key, title in groups.items():
        lines.extend(["", f"## {title}", "", "| 会议与年份 | 论文 | 贡献 | 效率与限制 |",
                      "| --- | --- | --- | --- |"])
        papers = [p for p in records if p["g"] == key]
        for p in sorted(papers, key=lambda item: (-item["y"], item["n"].casefold())):
            venue = f'{safe(p["v"])} {p["y"]}'
            note = p.get("status") or ("邻近研究" if p.get("adj") else "")
            if note:
                venue += "<br>" + safe(note)
            name = safe(p["n"])
            paper = safe(p["title"]).replace("[", "&#91;").replace("]", "&#93;")
            url = p["url"].replace("(", "%28").replace(")", "%29")
            lines.append(f'| {venue} | **{name}**<br>[{paper}]({url}) | '
                         f'{safe(p["s"])} | {safe(p["cost"])} |')
    (root / "CATALOG.md").write_bytes(("\n".join(lines) + "\n").encode("utf-8"))
    print(f"已更新目录，共 {count} 条。")


if __name__ == "__main__":
    main()
