# 快速发布指南

> 📖 完整版本请查看 [RELEASE.md](./RELEASE.md)

## 🚀 3 步发布流程

### 1️⃣ 添加 Changeset

每次完成功能后：

```bash
pnpm changeset
```

按提示选择包、版本类型和描述，然后提交：

```bash
git add .changeset/
git commit -m "docs: add changeset"
git push
```

### 2️⃣ 生成版本

准备发布时：

```bash
pnpm version
git add .
git commit -m "chore(release): version packages"
git push
```

### 3️⃣ 发布

```bash
pnpm run release
git push --follow-tags
```

---

## 🤖 自动化发布（推荐）

### 设置 NPM Token

1. 在 https://www.npmjs.com/ 生成 Automation Token
2. 在 GitHub 仓库添加 Secret: `NPM_TOKEN`

### 工作流程

1. 推送 changeset → 自动创建 Release PR
2. 合并 PR → 自动发布到 npm

---

## 📝 版本规范

- **Patch** (0.0.x) - Bug 修复
- **Minor** (0.x.0) - 新功能
- **Major** (x.0.0) - 破坏性变更

---

## ✅ 发布前检查

```bash
# 1. Lint
pnpm run lint:all

# 2. Build
pnpm run build

# 3. 查看待发布内容
pnpm changeset status
```

---

## 🐛 常见问题

**发布失败 401？**

```bash
npm login
npm whoami
```

**没有 changeset？**

```bash
pnpm changeset
```

**版本没更新？**

```bash
pnpm version
```

---

**详细文档：** [RELEASE.md](./RELEASE.md)
