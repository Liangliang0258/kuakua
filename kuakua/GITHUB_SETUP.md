# 夸夸思琪 - GitHub 云同步方案

## 使用 GitHub Gist 作为免费云端数据库

这个方案完全免费,只需要一个 GitHub 账号!

## 步骤 1: 创建 GitHub Personal Access Token

1. 登录 GitHub
2. 点击右上角头像 -> **Settings**
3. 左侧菜单最下方 -> **Developer settings**
4. 左侧 **Personal access tokens** -> **Tokens (classic)**
5. 点击 **Generate new token (classic)**
6. 设置:
   - Note: `夸夸思琪`
   - Expiration: `No expiration` (永不过期)
   - 勾选 `gist` 权限
7. 点击底部 **Generate token**
8. **复制生成的 token** (只显示一次,务必保存!)

## 步骤 2: 创建 Gist 存储数据

1. 访问 https://gist.github.com/
2. 点击 **+** -> **New gist**
3. 描述: `夸夸思琪数据`
4. 文件名: `compliments.json`
5. 内容:
```json
[
  {"id": "1", "content": "思琪今天真漂亮!", "createdBy": "user", "createdAt": 1704067200000},
  {"id": "2", "content": "思琪的笑容像阳光一样温暖~", "createdBy": "user", "createdAt": 1704067201000}
]
```
6. 点击 **Create public gist**
7. 记录 gist ID (URL 中的随机字符串,如 `abc123def456`)

## 步骤 3: 配置网站

打开 `index.html`,找到第 530 行左右的 Config 配置:

```javascript
const Config = {
    // GitHub 配置
    GITHUB_TOKEN: '你的GitHub_Token',  // 步骤1获取的token
    GIST_ID: '你的Gist_ID',          // 步骤2获取的gist ID

    // 或者使用 JSONBin (更简单)
    // JSONBIN_KEY: '你的JSONBin_API_Key',  // 从 https://jsonbin.io 获取
    // USE_JSONBIN: true,
    ...
};
```

## 步骤 4: 上传到 GitHub

1. 创建 GitHub 仓库
2. 上传所有文件
3. 启用 GitHub Pages

## 完成!

现在无论在哪里访问,数据都会自动同步!

## 备选方案:使用 JSONBin (更简单)

如果觉得 GitHub 太复杂,可以用 JSONBin:

1. 访问 https://jsonbin.io 注册
2. 创建新的 bin
3. 复制 API Key
4. 修改 Config:
```javascript
const Config = {
    USE_JSONBIN: true,
    JSONBIN_KEY: '你的API_Key',
    JSONBIN_ID: '你的Bin_ID',
    ...
};
```
