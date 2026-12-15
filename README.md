# PIR Atlas · 私有信息检索研究图谱

从数据库里读一条记录，怎样让服务器看不出你读的是哪一条？PIR Atlas 按研究问题串起相关论文。沿着箭头，可以看到一项改进省下了什么，又多花了什么。

**[打开交互图谱](https://1jt.github.io/pir-atlas/)**　·　[思维导图](https://1jt.github.io/pir-atlas/#map)　·　[166 条文献的中文目录](CATALOG.md)　·　[下载离线版](https://github.com/1jt/pir-atlas/archive/refs/heads/main.zip)

[![七个研究方向和 1995–2026 年 PIR 研究年表](preview.png)](https://1jt.github.io/pir-atlas/)

## 从哪里读起

[演示一次查询](https://1jt.github.io/pir-atlas/#primer)有五个例子。双服务器演示取自 [Chor 等人的基础协议](https://www.cs.umd.edu/~gasarch/TOPICS/pir/first.pdf#page=8)。选定一个比特，切到服务器 A 或 B，看看只拿到一份请求的一方能看到什么。

四个单服务器例子共用一张虚构的图书馆余座表。选中南馆三层，依次看请求、服务器计算和还原结果。切换方案时会保留选中的位置。右上角的“方案对照”列出各例的在线开销。

| 单服务器演示 | 可以试什么 | 构造依据 |
| --- | --- | --- |
| [密文选取](https://1jt.github.io/pir-atlas/#primer=paillier) | 对同一个位置重新加密，观察 16 个密文与最终余座数 | [Paillier §8](https://www.cs.tau.ac.il/~fiat/crypt07/papers/Pai99pai.pdf#page=13) 的加法同态性质。这里的逐格选择只用于教学 |
| [矩阵提示](https://1jt.github.io/pir-atlas/#primer=simplepir) | 追踪列标记，核对客户端如何抵消随机项并舍入 | [SimplePIR §4，图 2、3](https://www.usenix.org/system/files/usenixsecurity23-henzinger.pdf#page=7) |
| [分块读取](https://1jt.github.io/pir-atlas/#primer=piano) | 比较提示和在线读取的四个位置，找出哪格被替换了 | [Piano 作者的单次查询示例](https://www.cs.cmu.edu/~csd-phd-blog/2024/piano-private-information-retrieval/) |
| [关键词匹配](https://1jt.github.io/pir-atlas/#primer=keyword) | 查南馆，再查没有收录的新馆，区分满座与未命中 | [Constant-weight PIR §3.1，式 (5)](https://www.usenix.org/system/files/sec22-mahdavi.pdf#page=7) |

所有演示都在浏览器里计算。Paillier 和 SimplePIR 使用小参数，不能保护真实查询。Piano 每次重新准备示例提示，省略了跨查询的刷新协议。关键词例子只计算明文匹配电路，省略同态加密和打包。

[研究年表](https://1jt.github.io/pir-atlas/)里选出 45 篇代表工作。首页每条细线代表一条文献，颜色表示研究方向。年表横线只表示同一问题的时间顺序。想看进展和代价，打开[七个方向的研究进展](https://1jt.github.io/pir-atlas/#progress)，可并排阅读各方向的三篇代表论文。

## 按问题找路线

| 想弄清的问题 | 打开技术路线 | 从这些论文开始 |
| --- | --- | --- |
| 多台服务器会串通，或者发来错误答案，怎么办？ | [01 · 多服务器与容错](https://1jt.github.io/pir-atlas/#route=multi) | CGKS、FSS / DPF、纠删码容错 PIR |
| 请求和回复能分别压到多小？ | [02 · 通信与打包](https://1jt.github.io/pir-atlas/#route=bandwidth) | SealPIR、OnionPIR、Spiral |
| 怎样只读一小部分数据库？数据更新怎么办？ | [03 · 预处理与更新](https://1jt.github.io/pir-atlas/#route=preprocessing) | CK20、Piano、Plinko |
| 低通信、低计算需要多少预存空间？ | [04 · 双高效 PIR](https://1jt.github.io/pir-atlas/#route=depir) | BIM、BIPW、LMW |
| 只知道关键词，怎么定位记录？ | [05 · 关键词与批量](https://1jt.github.io/pir-atlas/#route=keyword) | Constant-weight PIR、PIRANA、ChalametPIR |
| 服务器答错了，客户端如何发现？ | [06 · 结果验证](https://1jt.github.io/pir-atlas/#route=verify) | Authenticated PIR、VeriSimplePIR |
| 第一次查询前，能不能省掉几百 MB 的下载？ | [07 · SimplePIR 之后](https://1jt.github.io/pir-atlas/#route=simplepir) | SimplePIR、YPIR、InsPIRe |
| 如何隐藏浏览器和搜索引擎里的查询？ | [08 · 实际应用](https://1jt.github.io/pir-atlas/#route=uses) | Checklist、Tiptoe、Peer2PIR |

也可以[查看全景图](overview.png)，或下载并解压后双击 `index.html`。图谱、搜索和对比都能离线运行。查看论文原文需要联网。

- **读图**　实线箭头表示直接改进，虚线箭头表示技术借鉴，点线表示同题对照。对照由编者选择，不能据此推断引用关系或优先权。思维导图的树枝只表示分类。
- **读论文**　悬停或用 Tab 聚焦可预览，点击可读详情和前后关联。手机上点“全部路线”切换主题。选“按时间读”可追踪同一个问题的历年进展。
- **查找与对比**　按 `/` 开始搜索，按 Esc 退出。点击加号，最多并排看四篇。论文索引支持按年份、会议和技术筛选，并导出 CSV。
- **收藏**　在论文详情里添加收藏，到论文索引的“我的收藏”导出清单。收藏只保存在当前浏览器中，不会自动同步到其他设备。清除站点数据前请先导出。
- **分享**　复制浏览器地址即可分享当前论文或路线，例如 [YPIR 论文详情](https://1jt.github.io/pir-atlas/#paper=54) 和 [Piano 的论文关系](https://1jt.github.io/pir-atlas/#net=46)。

## 通信量图怎么看

在 [SimplePIR 之后](https://1jt.github.io/pir-atlas/#route=simplepir) 这条路线中，选择 SimplePIR 或 YPIR，拖动滑块即可改变查询次数。假设同一客户端反复查同一个 32 GB 的静态库，每次取 1 字节，SimplePIR 的提示只下载一次。用 [YPIR 论文摘要中的同机实验](https://www.usenix.org/conference/usenixsecurity24/presentation/menon) 估算，查询 q 次后，SimplePIR 累计约传输 `724 + 1.5q` MB，YPIR 约传输 `2.5q` MB。

两条线在约 700 次查询附近相交。论文摘要中的数值经过取整，这个交点只能作为估计。数据库更新、提示失效或使用多个客户端都会改变结果。提示复用方式见 [SimplePIR 原文](https://www.usenix.org/system/files/usenixsecurity23-henzinger.pdf#page=2)。

## 收录范围

[收录分布](https://1jt.github.io/pir-atlas/#counts)只包含下面第一类文献。点击任意非零数字查看对应的论文。收录数量受选文范围影响，不能用来推断全领域的发文增长率。

资料整理至 2026 年 12 月 12 日。共 166 条记录、240 条关联。

| 范围 | 数量 |
| --- | ---: |
| 2018–2026 年会议与会刊中的 PIR 主题论文 | 129 |
| 同期相关应用与邻近研究 | 22 |
| 2018 年前的基础工作 | 8 |
| 海报、预印本与会议预告 | 7 |

重点查阅 S&P、CCS、USENIX Security、NDSS、CRYPTO、EUROCRYPT、ASIACRYPT 和 TCC，另收录理论、信息论、数据库与系统会议的相关工作。PETS / PoPETs 和 PVLDB 按会议关联出版物计入。同一工作按一条记录统计。信息论容量、图学习、硬件与交叉应用为选读，仍有遗漏。预告和未核实会议归属的稿件单独标注。

## 部署自己的副本

1. 新建公开仓库，例如 `pir-atlas`。把本项目的文件提交到 `main` 分支根目录，确保 `index.html` 位于最外层。
2. 打开仓库 **Settings → Pages**，在 **Build and deployment** 下将 **Source** 设为 **Deploy from a branch**。
3. 选 **main** 和 **/ (root)**，点击 **Save**。部署完成后，从 Pages 设置页打开站点。具体设置见 [GitHub Pages 发布来源说明](https://docs.github.com/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

项目使用相对路径，无需安装 Node.js、构建工具或后端。仓库只含图谱、题录和公开来源链接，不分发论文 PDF。

## 更新文献

`papers.js` 保存题录与关联。每篇使用稳定的整数 `id`。新增时填写题名、会议、年份、方法、效率及公开来源。每条关联写作 `[相关论文编号, "改进", "具体改进"]`，关系也可写“借鉴”或“对照”。由后作指向前作记录一次即可。研究方向、年表和路线目录在 `atlas.js`，查询演示在 `primer.js`，路线图、论文索引和详情在 `app.js`。样式分为 `styles.css`、`library.css`、`atlas.css` 和 `primer.css`。部署到其他网址时，请同步修改分享链接和预览图地址。

在项目根目录用 Python 3.9 或更新版本运行以下命令。两项检查都只用标准库。

```sh
python validate.py
python catalog.py
```

第一条检查必填字段、重复题录、年表与研究进展中的论文编号、关联编号、网址格式和私有路径。第二条更新本文链接的文字目录。检查不会逐一访问外部网页。欢迎补充遗漏或纠错，请附论文原文、会议页或对应表格页码。

修改演示计算后，可以运行 `node test-primer.cjs` 检查单服务器例子的还原结果。测试只用 Node.js 内置模块。
