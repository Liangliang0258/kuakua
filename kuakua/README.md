# 夸夸思琪 ❤️

一个粉色系的夸夸话网站,情侣两人使用,支持跨设备数据同步。

## 功能

- 随机显示一条夸思琪的话
- 可以添加新的夸夸话
- 可以删除夸夸话
- 跨设备数据同步 (使用 Cloudflare Workers)

## 快速开始

### 方式一: 本地使用 (无需服务器)

直接打开 `index.html` 文件即可使用,数据存储在浏览器本地。

### 方式二: 部署到 Cloudflare (跨设备同步)

#### 1. 注册 Cloudflare 账号

访问 https://dash.cloudflare.com/sign-up 注册账号 (免费)

#### 2. 安装 Wrangler CLI

```bash
npm install -g wrangler
```

#### 3. 登录 Cloudflare

```bash
wrangler login
```

#### 4. 创建 KV 命名空间

```bash
# 创建生产环境 KV
wrangler kv:namespace create COMPLIMENTS
```

记下返回的 ID,例如:
```
{ binding = "COMPLIMENTS", id = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" }
```

#### 5. 更新 wrangler.toml

将上一步获取的 ID 填入 `wrangler.toml` 文件:

```toml
[[kv_namespaces]]
binding = "COMPLIMENTS"
id = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"  # 替换为实际的 ID
```

#### 6. 部署

```bash
wrangler deploy
```

部署成功后,会显示 API 地址,例如:
```
Published kuakuasiqi-api (0.12 sec)
  https://kuakuasiqi-api.your-subdomain.workers.dev
```

#### 7. 更新前端配置

编辑 `index.html`,修改 `Config.API_BASE`:

```javascript
const Config = {
  API_BASE: 'https://kuakuasiqi-api.your-subdomain.workers.dev',  // 你的 Workers 地址
  // ...
};
```

## 项目结构

```
kuakuasiqi/
├── index.html       # 前端页面 (单文件,包含 HTML + CSS + JS)
├── worker.js        # Cloudflare Workers 后端 API
├── wrangler.toml    # Cloudflare Workers 配置
└── README.md        # 说明文档
```

## API 端点

部署后可用的 API:

- `GET /api/compliments` - 获取所有夸夸话
- `GET /api/compliments/random` - 获取随机一条
- `POST /api/compliments` - 添加新的夸夸话
- `DELETE /api/compliments/:id` - 删除一条

## 数据结构

```javascript
{
  id: "string",           // 唯一标识
  content: "string",      // 夸夸内容
  createdBy: "user",      // 创建者
  createdAt: 1704067200000 // 创建时间戳
}
```

## 预置夸夸话

项目预置了 20 条夸夸话,首次打开时会自动加载。

## 成本

- Cloudflare 免费额度: 每天 100,000 次请求
- KV 存储: 1GB
- 完全免费,无需信用卡

## 技术栈

- 前端: 纯 HTML + CSS + JavaScript
- 后端: Cloudflare Workers
- 存储: Cloudflare KV
- 部署: Cloudflare Workers

## 样式参考

复用了 [what_eat/what_eat.html](../what_eat/what_eat.html) 的样式系统。

## 许可

MIT
