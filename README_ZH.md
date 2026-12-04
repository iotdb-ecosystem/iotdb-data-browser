# IoTDB 数据浏览器

[English](README.md) | 中文

通过 IoTDB REST 接口（Tree REST v2 与 Table REST v1）浏览 Apache IoTDB 数据并执行 SQL 的桌面应用。

[![CI](https://github.com/iotdb-ecosystem/iotdb-data-browser/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/iotdb-ecosystem/iotdb-data-browser/actions/workflows/ci.yml)

## 功能

- Tree 连接把读操作发往 `/rest/v2/query`，其余操作发往 `/rest/v2/nonQuery`；Table 连接使用 `/rest/table/v1/query` 与 `/rest/table/v1/nonQuery`，并在每个请求体中带上所选数据库。
- 依次浏览数据库（`SHOW DATABASES`）、设备（`SHOW DEVICES`）或表（`SHOW TABLES`），以及结构（Tree 为 `SHOW TIMESERIES`，Table 为 `DESCRIBE`）。
- 数据表格每次按 20 行翻页，使用 `ORDER BY time ... LIMIT 21 OFFSET n`——多取的一行只用于判断是否还有下一页——并支持可选的时间倒序与时间范围筛选。
- SQL 控制台可执行任意语句；单次响应上限 8 MiB，INT64 以字符串解析，因此超出 `Number.MAX_SAFE_INTEGER` 的时间戳也不会失真。

## 界面截图

| | |
| --- | --- |
| <img src="docs/screenshots/01-connect.png" width="100%" /> | <img src="docs/screenshots/02-browse.png" width="100%" /> |
| **连接** - 配置 IoTDB 地址：协议、主机、端口、账号与数据模型。 | **浏览** - 数据库下的设备列表与分页数据表格。 |
| <img src="docs/screenshots/03-sql-console.png" width="100%" /> | <img src="docs/screenshots/04-schema.png" width="100%" /> |
| **控制台** - 执行语句并查看结果表格。 | **结构** - 选中设备背后的时间序列。 |

## 兼容性

| IoTDB 版本 | 数据模型 | REST 协议 | Node.js |
| --- | --- | --- | --- |
| 2.x | Tree | REST v2：`/rest/v2/query`、`/rest/v2/nonQuery`，HTTP 或 HTTPS | 20 或更高（CI：20.x、22.x） |
| 2.x | Table | REST v1：`/rest/table/v1/query`、`/rest/table/v1/nonQuery`，HTTP 或 HTTPS | 20 或更高（CI：20.x、22.x） |

应用窗口运行在 Electron 11.5 上，版本固定在 `package.json` 中并由 `npm ci` 安装。

## 构建

前置条件：Node.js 20 或更高、npm 9 或更高，以及桌面会话——应用会打开 Electron 窗口。

```sh
git clone https://github.com/iotdb-ecosystem/iotdb-data-browser.git
cd iotdb-data-browser
npm ci
npm start
```

`npm run build` 仍会用继承的配置调用 electron-builder 22 打包安装程序；CI 不执行它。

## 测试

```sh
npm test
```

CI 在 Node 20.x 与 22.x 上只运行 `npm ci` 与 `npm test`，不涉及 Electron 打包，也不需要桌面会话。同样无需运行中的 IoTDB：测试套件会启动临时 HTTP 服务、回放 Tree 与 Table REST 响应，并校验路由、分页 SQL、标识符校验、错误映射与 INT64 解码。`npm run test:iotdb:live` 是对应的可选脚本，通过 `IOTDB_REST_URL`、`IOTDB_USER`、`IOTDB_PASSWORD` 对接真实服务。

## 配置

连接配置保存在窗口的 `localStorage`（`links`）中且不含密码；密码仅保留在本次会话的内存中。

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| Host | - | 主机名或 IP 地址，IPv6 使用方括号 |
| REST 端口 | `18080` | IoTDB REST 端口 |
| 协议 | `http` | `http` 或 `https` |
| SQL 模型 | `table` | `tree`（REST v2）或 `table`（REST v1） |
| 用户名 | - | 通过 HTTP Basic 认证发送，通常为 `root` |
| 密码 | - | 通过 HTTP Basic 认证发送，不写入磁盘 |
| 超时 | 15000 ms | 单次请求；超过 8 MiB 的响应会被中断 |

连接配置示例：

```text
Host      iotdb.example
REST port 18080
Protocol  https
SQL model tree
Username  root
Password  ******
```

## 用法

1. 执行 `npm start`。
2. 点击 **新建连接**，填写上面的连接配置。
3. 选择数据库与对象查看数据表格，或在 SQL 页签中输入语句：

```sql
SHOW DATABASES;
SELECT * FROM root.factory.room LIMIT 20;
```

Table 数据库使用 `factory` 这类普通名称，查询形式同样是 `SELECT * FROM sensors`。

## 项目状态

独立项目。由本组织维护；欢迎参与贡献或咨询采用。

## 许可证

Apache-2.0，见 [LICENSE](LICENSE)。代码源自 2021 年由 *skye* 发布、以 CC0-1.0 授权的社区桌面 GUI 项目，原始许可证文本逐字保留在 [licenses/CC0.txt](licenses/CC0.txt)；详见 [NOTICE](NOTICE)。
