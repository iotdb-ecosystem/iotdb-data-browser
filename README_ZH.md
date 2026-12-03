# IoTDB 数据浏览器

通过 IoTDB REST 接口（Tree REST v2 与 Table REST v1）浏览 Apache IoTDB 数据并执行 SQL 的桌面应用。英文主文档见 [README.md](README.md)。

## 功能

- Tree 连接把读语句发往 `/rest/v2/query`，其余语句发往 `/rest/v2/nonQuery`；Table 连接使用 `/rest/table/v1/query` 与 `/rest/table/v1/nonQuery`，并在请求体中带上所选数据库。
- 依次浏览数据库（`SHOW DATABASES`）、设备或表（`SHOW DEVICES` / `SHOW TABLES`）以及结构（`SHOW TIMESERIES` / `DESCRIBE`）。
- 数据表格每页 20 行（`LIMIT 21 OFFSET n`，多取一行用于判断是否还有下一页），支持时间倒序与时间范围筛选。
- SQL 控制台可执行任意语句；单次响应上限 8 MiB，INT64 以字符串解析，超出 `Number.MAX_SAFE_INTEGER` 的时间戳不会失真。

## 兼容性

| IoTDB 版本 | 数据模型 | REST 接口 | Node.js |
| --- | --- | --- | --- |
| 2.x | Tree | REST v2 | 20 或更高（CI：20.x、22.x） |
| 2.x | Table | REST v1 | 20 或更高（CI：20.x、22.x） |

窗口运行在 `package.json` 中锁定的 Electron 11.5 上，由 `npm ci` 安装。

## 构建

```sh
npm ci
npm start
```

`npm run build` 仍使用继承的 electron-builder 22 配置打包安装程序，CI 不执行它。

## 测试

```sh
npm test
```

无需运行中的 IoTDB：测试会启动临时 HTTP 服务并回放 Tree 与 Table 响应。`npm run test:iotdb:live` 通过 `IOTDB_REST_URL`、`IOTDB_USER`、`IOTDB_PASSWORD` 对接真实服务。

## 配置

连接配置保存在窗口的 `localStorage`（`links`）中且不含密码；密码仅保留在本次会话的内存中。

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| Host | - | 主机名或 IP，IPv6 使用方括号 |
| REST 端口 | `18080` | IoTDB REST 端口 |
| 协议 | `http` | `http` 或 `https` |
| 模型 | `table` | `tree`（REST v2）或 `table`（REST v1） |
| 用户名 | - | HTTP Basic，通常为 `root` |
| 密码 | - | HTTP Basic，不落盘 |
| 超时 | 15000 ms | 单次请求；超过 8 MiB 的响应会被中断 |

## 用法

1. 执行 `npm start`。
2. 点击 `+`，选择 **Apache IoTDB**，填写上面的连接信息。
3. 选择数据库与对象查看数据表格，或在 SQL 页签执行：

```sql
SHOW DATABASES;
SELECT * FROM root.factory.room LIMIT 20;
```

## 项目状态

独立项目，与 Apache Software Foundation、Apache IoTDB、Timecho 无隶属或背书关系。

## 许可证

CC0 1.0 Universal，见 [LICENSE.md](LICENSE.md)。代码源自 2021 年由 *skye* 发布的社区桌面 GUI 项目（CC0-1.0），后在此改造为 IoTDB 数据浏览器。
