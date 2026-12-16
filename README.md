# PIR Atlas · 私有信息检索研究图谱

从数据库里读一条记录，怎样让服务器看不出你读的是哪一条？PIR Atlas 按研究问题串起相关论文。沿着箭头，可以看到一项改进省下了什么，又多花了什么。

**[打开交互图谱](https://1jt.github.io/pir-atlas/)**　·　[思维导图](https://1jt.github.io/pir-atlas/#map)　·　[166 条文献的中文目录](CATALOG.md)　·　[下载离线版](https://github.com/1jt/pir-atlas/archive/refs/heads/main.zip)

[![七个研究方向和 1995–2026 年 PIR 研究年表](preview.png)](https://1jt.github.io/pir-atlas/)

## 从哪里读起

[演示一次查询](https://1jt.github.io/pir-atlas/#primer)里有三张图，共用一排 9 个数。点一下想查的数，再切换到服务器视角，看看哪些信息没有随请求发出去。

- [双服务器](https://1jt.github.io/pir-atlas/#primer)给两台互不串通的服务器各一份随机位置清单。两份清单只差目标位置。图中数据均为正数，用两个和的绝对差还原。位置选择沿用[双副本查询的思路](https://www.cs.umd.edu/~gasarch/TOPICS/pir/first.pdf#page=8)。
- [同态查询](https://1jt.github.io/pir-atlas/#primer=homomorphic)让目标乘 1，其余乘 0。图中展开的是[同态内积](https://65610.csail.mit.edu/2025/lec/l06-pir.pdf#page=5)的明文含义。锁表示密文，页面没有执行实际加密。
- [分块读取](https://1jt.github.io/pir-atlas/#primer=blocks)把数据分成三块。客户端在预处理时存下若干组数的和，每组在每块各取一个数。查找时用同一块中预存的随机项替换目标，服务器只需读三个位置。图中只画[一次查询](https://www.cs.cmu.edu/~csd-phd-blog/2024/piano-private-information-retrieval/)，不涉及多轮查询的提示刷新。

三张图用固定样例开场。换位置或重新抽取会在浏览器内计算，所有数据仅供讲解。文献的具体协议、实验条件与局限见相应论文条目。

### [Piano 的交互流程](https://1jt.github.io/pir-atlas/#flow=46)

先看左边的 H₁。客户端把八行提示值都置为 0。每收到一块，各行按自己的索引取一个值，异或进提示值。H₁ 依次变成 `0 → 131 → 46 → 149 → 117`。点其他行可以跟踪它选中的记录。蓝色的 `#6` 是索引，距块首 `#4` 的偏移是 `2`，记录值是 `173`。

图内可以暂停、重播当前步骤，也可以点动作名称直接跳到那一帧。底栏的「自动播放」会连续播放六步。用旁边的倍速菜单调速，范围为 0.25× 至 2×，默认 0.75×。播放或暂停时都能调整，浏览器会记住上次的选择。点击传输线可按当前速度重播请求或应答。系统开启减少动态效果时，默认直接展示各步结果。

会议版查 #6 时，从偏移向量 `[1, 2, 0, 1]` 删除第二项，按原顺序发出 `[1, 0, 1]`。服务器对四种空位分别计算，返回 `[254, 216, 195, 144]`。客户端取第二项，算出 `117 ⊕ 216 = 173`。见[作者修订稿附录 A](https://eprint.iacr.org/2023/452.pdf#page=20)。

[修订稿的同块替换](https://1jt.github.io/pir-atlas/#flow=46&v=revised)在预处理时就为每块随机保存几对索引和值。示例中第 2 块存了 `#5 → 165` 和 `#7 → 168`。第一次查 #6，客户端用 #5 替换 #6，发出 `[1, 5, 8, 13]`。服务器返回 125，客户端用预存的 165 算出 `117 ⊕ 125 ⊕ 165 = 173`。再查同一块的另一条记录会用到 #7。见[修订稿图 1](https://eprint.iacr.org/2023/452.pdf#page=6)。

两版还原结果后都会删除用过的那行提示，再用备用提示和刚读到的记录补回这一行。选「再查一条」可以用更新后的表查另一个索引。

示例有 16 条记录，每条 1 字节。数据和密钥对应的偏移固定，便于复算。每块的备用项可演示两次不同索引的查询，示例省略随机置换、重复查询缓存、失败处理和整表重建。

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

`papers.js` 保存题录与关联。每篇使用稳定的整数 `id`。新增时填写题名、会议、年份、方法、效率及公开来源。每条关联写作 `[相关论文编号, "改进", "具体改进"]`，关系也可写“借鉴”或“对照”。由后作指向前作记录一次即可。研究方向、年表和路线目录在 `atlas.js`，查询演示在 `primer.js`，路线图、论文索引和详情在 `app.js`。单篇论文的交互流程在 `flow.js`，通过 `registry` 按论文 `id` 注册。只有注册过的文章会出现「查看流程」入口。样式分为 `styles.css`、`library.css`、`atlas.css`、`primer.css` 和 `flow.css`。部署到其他网址时，请同步修改分享链接和预览图地址。

在项目根目录用 Python 3.9 或更新版本运行以下命令。两项检查都只用标准库。

```sh
python validate.py
python catalog.py
```

第一条检查必填字段、重复题录、年表与研究进展中的论文编号、关联编号、网址格式和私有路径。第二条更新本文链接的文字目录。检查不会逐一访问外部网页。欢迎补充遗漏或纠错，请附论文原文、会议页或对应表格页码。

修改演示计算后，可以运行 `node test-primer.cjs` 检查三种基本方式的还原结果。运行 `node test-flow.cjs` 检查预处理的五个状态、会议版的 64 种偏移向量、修订稿的 256 种索引组合，以及两个版本各 240 组不同下标的连续查询。测试只用 Node.js 内置模块。
