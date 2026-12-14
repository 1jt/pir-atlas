# PIR Atlas · 私有信息检索研究图谱

从数据库里读一条记录，怎样让服务器看不出你读的是哪一条？PIR Atlas 按研究问题串起相关论文。沿着箭头，可以看到一项改进省下了什么，又多花了什么。

**[打开交互图谱](https://1jt.github.io/pir-atlas/)**　·　[思维导图](https://1jt.github.io/pir-atlas/#map)　·　[166 条文献的中文目录](CATALOG.md)　·　[下载离线版](https://github.com/1jt/pir-atlas/archive/refs/heads/main.zip)

[![从 SimplePIR 出发的三条分支与累计通信量估算](preview.png)](https://1jt.github.io/pir-atlas/)

## 从哪里读起

| 想弄清的问题 | 打开技术脉络 | 从这些论文开始 |
| --- | --- | --- |
| 第一次查询前，能不能省掉几百 MB 的下载？ | [01 · SimplePIR 之后](https://1jt.github.io/pir-atlas/#route=simplepir) | SimplePIR、YPIR、InsPIRe |
| 怎样只读一小部分数据库？数据更新怎么办？ | [02 · 预处理与更新](https://1jt.github.io/pir-atlas/#route=preprocessing) | CK20、Piano、Plinko |
| 请求和回复能分别压到多小？ | [03 · 通信与打包](https://1jt.github.io/pir-atlas/#route=bandwidth) | SealPIR、OnionPIR、Spiral |
| 服务器答错了，客户端如何发现？ | [04 · 结果验证](https://1jt.github.io/pir-atlas/#route=verify) | Authenticated PIR、VeriSimplePIR |
| 只知道关键词，怎么定位记录？ | [05 · 关键词与批量](https://1jt.github.io/pir-atlas/#route=keyword) | Constant-weight PIR、PIRANA、ChalametPIR |
| 低通信、低计算需要多少预存空间？ | [06 · 双高效 PIR](https://1jt.github.io/pir-atlas/#route=depir) | BIM、BIPW、LMW |
| 多台服务器会串通，或者发来错误答案，怎么办？ | [07 · 多服务器与容错](https://1jt.github.io/pir-atlas/#route=multi) | CGKS、FSS / DPF、纠删码容错 PIR |
| 如何隐藏浏览器和搜索引擎里的查询？ | [08 · 实际应用](https://1jt.github.io/pir-atlas/#route=uses) | Checklist、Tiptoe、Peer2PIR |

也可以[查看全景图](overview.png)，或下载并解压后双击 `index.html`。图谱、搜索和对比都能离线运行。查看论文原文需要联网。

- **读图**　实线箭头表示直接改进，虚线箭头表示技术借鉴，点线表示同题对照。对照由编者选择，不能据此推断引用关系或优先权。思维导图的树枝只表示分类。
- **读论文**　悬停或用 Tab 聚焦可预览，点击可读详情和前后关联。手机上点“全部路线”切换主题。选“按时间读”可追踪同一个问题的历年进展。
- **查找与对比**　按 `/` 开始搜索，按 Esc 退出。点击加号，最多并排看四篇。论文索引支持按年份、会议和技术筛选，并导出 CSV。
- **分享**　复制浏览器地址即可分享当前论文或路线，例如 [YPIR 论文详情](https://1jt.github.io/pir-atlas/#paper=54) 和 [Piano 的论文关系](https://1jt.github.io/pir-atlas/#net=46)。

## 通信量图怎么看

首页可拖动查询次数。假设同一客户端反复查同一个 32 GB 的静态库，每次取 1 字节，SimplePIR 的提示只下载一次。用 [YPIR 论文摘要中的同机实验](https://www.usenix.org/conference/usenixsecurity24/presentation/menon) 估算，查询 q 次后，SimplePIR 累计约传输 `724 + 1.5q` MB，YPIR 约传输 `2.5q` MB。

两条线在约 700 次查询附近相交。论文摘要中的数值经过取整，这个交点只能作为估计。数据库更新、提示失效或使用多个客户端都会改变结果。提示复用方式见 [SimplePIR 原文](https://www.usenix.org/system/files/usenixsecurity23-henzinger.pdf#page=2)。

## 收录范围

资料整理至 2026 年 12 月 12 日。共 166 条记录、240 条关联。

| 范围 | 数量 |
| --- | ---: |
| 2018–2026 年会议与会刊中的 PIR 主题论文 | 129 |
| 同期相关应用与邻近研究 | 22 |
| 2018 年前的基础工作 | 8 |
| 海报、预印本与会议预告 | 7 |

重点查阅 S&P、CCS、USENIX Security、NDSS、CRYPTO、EUROCRYPT、ASIACRYPT 和 TCC，另收录理论、信息论、数据库与系统会议的相关工作。PETS / PoPETs 和 PVLDB 按会议关联出版物计入。同一工作按一条记录统计。信息论容量、图学习、硬件与交叉应用为选读，仍有遗漏。预告和未核实会议归属的稿件单独标注。

## 发布到 GitHub Pages

1. 新建公开仓库，例如 `pir-atlas`。把本项目的文件提交到 `main` 分支根目录，确保 `index.html` 位于最外层。
2. 打开仓库 **Settings → Pages**，在 **Build and deployment** 下将 **Source** 设为 **Deploy from a branch**。
3. 选 **main** 和 **/ (root)**，点击 **Save**。部署完成后，从 Pages 设置页打开站点。具体设置见 [GitHub Pages 发布来源说明](https://docs.github.com/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

项目使用相对路径，无需安装 Node.js、构建工具或后端。仓库只含图谱、题录和公开来源链接，不分发论文 PDF。

## 更新文献

`papers.js` 保存题录与关联。每篇使用稳定的整数 `id`。新增时填写题名、会议、年份、方法、效率及公开来源。每条关联写作 `[相关论文编号, "改进", "具体改进"]`，关系也可写“借鉴”或“对照”。由后作指向前作记录一次即可。精选路线和界面逻辑在 `app.js`，样式在 `styles.css`。

在项目根目录用 Python 3.9 或更新版本运行以下命令。两项检查都只用标准库。

```sh
python validate.py
python catalog.py
```

第一条检查必填字段、重复题录、关联编号、网址格式和私有路径。第二条更新本文链接的文字目录。检查不会逐一访问外部网页。欢迎补充遗漏或纠错，请附论文原文、会议页或对应表格页码。
