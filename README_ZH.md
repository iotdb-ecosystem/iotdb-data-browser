# IoTDB 桌面管理器

一个跨平台桌面应用，通过 REST 接口连接 Apache IoTDB 并浏览时序数据。

## 功能

- 支持 IoTDB 2.x Tree REST v2 和 Table REST v1。
- 配置主机、REST 端口、HTTP 或 HTTPS、认证信息和请求超时。
- 浏览数据库、Tree 设备、Table 表及对象结构。
- 使用 SQL 控制台查询或修改数据，并分页查看结果。
- 按时间范围筛选数据。

连接前请在服务端启用 IoTDB REST 服务。REST 默认端口为 `18080`。Tree
数据库使用 `root.factory` 一类的完整路径；Table 数据库使用普通名称。\
在不可信网络中连接时应使用 HTTPS。

## 开发

```sh
npm install
npm run start
```

使用 `npm run build` 构建桌面安装包。
