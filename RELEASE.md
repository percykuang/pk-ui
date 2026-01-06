# 发布指南

本文档说明如何发布 pk-ui 组件库的新版本。

## 📋 目录

- [快速开始](#快速开始)
- [发布流程](#发布流程)
- [自动化发布](#自动化发布)
- [手动发布](#手动发布)
- [发布检查清单](#发布检查清单)
- [常见问题](#常见问题)

---

## 🚀 快速开始

### 前置要求

1. **npm 账号和权限**

   ```bash
   # 登录 npm
   npm login

   # 验证登录状态
   npm whoami
   ```

2. **Git 权限**
   - 对仓库有 push 权限
   - 对 main 分支有写入权限

3. **环境准备**

   ```bash
   # 确保依赖已安装
   pnpm install

   # 确保代码是最新的
   git pull origin main
   ```

---

## 📝 发布流程

### 1️⃣ 开发阶段：添加 Changeset

每次完成功能开发或 Bug 修复后，添加一个 changeset：

```bash
pnpm changeset
```

**交互式提示：**

```
🦋  Which packages would you like to include?
› ◯ @pk/ui
  ◯ @pk/hooks
  ◯ @pk/utils
```

选择发生变更的包（空格选择，回车确认）

```
🦋  Which packages should have a major bump?
🦋  Which packages should have a minor bump?
🦋  Which packages should have a patch bump?
```

选择版本类型：

- **patch (0.0.x)**: Bug 修复，不改变 API
- **minor (0.x.0)**: 新功能，向后兼容
- **major (x.0.0)**: 破坏性变更

```
🦋  Please enter a summary for this change
```

输入变更描述（将出现在 CHANGELOG 中）

**示例：**

```
Added dark mode support to Button component
```

### 2️⃣ 提交 Changeset

```bash
git add .changeset/
git commit -m "docs(changeset): add changeset for Button dark mode"
git push
```

### 3️⃣ 发布准备：生成版本

当准备发布时，运行：

```bash
pnpm version
```

这会：

- ✅ 读取所有 changeset 文件
- ✅ 更新 `package.json` 的版本号
- ✅ 生成 `CHANGELOG.md`
- ✅ 删除已处理的 changeset 文件

**示例输出：**

```
🦋  info @pk/ui has been updated to 0.1.0
🦋  info @pk/hooks has been updated to 0.0.2
```

### 4️⃣ 检查变更

```bash
# 查看版本变更
git diff

# 查看生成的 CHANGELOG
cat packages/ui/CHANGELOG.md
```

### 5️⃣ 提交版本变更

```bash
git add .
git commit -m "chore(release): version packages"
git push
```

### 6️⃣ 发布到 npm

```bash
# 方式 1：使用快捷命令（推荐）
pnpm run release

# 方式 2：分步执行
pnpm run build
pnpm changeset publish
```

### 7️⃣ 推送 Git Tags

```bash
git push --follow-tags
```

---

## 🤖 自动化发布（GitHub Actions）

### 配置步骤

#### 1. 设置 NPM_TOKEN

1. 在 npm 网站生成 Access Token：
   - 访问 https://www.npmjs.com/settings/your-username/tokens
   - 点击 "Generate New Token" → "Classic Token"
   - 选择 "Automation"
   - 复制生成的 token

2. 在 GitHub 仓库添加 Secret：
   - 进入仓库 Settings → Secrets and variables → Actions
   - 点击 "New repository secret"
   - Name: `NPM_TOKEN`
   - Value: 粘贴你的 npm token
   - 点击 "Add secret"

#### 2. 工作流程

当你推送 changeset 到 main 分支时：

1. **自动创建 Release PR**
   - GitHub Actions 检测到有 changeset
   - 自动创建一个 "Version Packages" PR
   - PR 包含所有版本更新和 CHANGELOG

2. **审查和合并**
   - 审查 PR 中的版本变更
   - 确认 CHANGELOG 正确
   - 合并 PR

3. **自动发布**
   - PR 合并后自动触发发布
   - 构建所有包
   - 发布到 npm
   - 创建 Git tags

### 查看发布状态

在 GitHub 仓库的 Actions 标签页查看：

- ✅ 成功：包已发布到 npm
- ❌ 失败：检查日志，通常是权限问题

---

## 🔧 手动发布

如果需要手动发布（不使用 GitHub Actions）：

### 完整流程

```bash
# 1. 确保在 main 分支
git checkout main
git pull origin main

# 2. 确保所有检查通过
pnpm run lint:all
pnpm run build

# 3. 添加 changeset（如果还没有）
pnpm changeset

# 4. 生成版本
pnpm version

# 5. 查看变更
git diff
cat packages/*/CHANGELOG.md

# 6. 提交版本变更
git add .
git commit -m "chore(release): version packages"

# 7. 发布到 npm
pnpm run release

# 8. 推送到 Git（包含 tags）
git push --follow-tags
```

---

## ✅ 发布检查清单

### 发布前

- [ ] 所有功能已合并到 main 分支
- [ ] 所有 changesets 已添加
- [ ] 代码通过所有 lint 检查
- [ ] 构建成功无错误
- [ ] 已登录 npm (`npm whoami`)
- [ ] Git 工作区干净 (`git status`)

### 发布中

- [ ] 版本号正确递增
- [ ] CHANGELOG 内容准确
- [ ] 发布到 npm 成功
- [ ] Git tags 已创建

### 发布后

- [ ] 在 npm 网站验证包已发布
- [ ] 测试安装新版本 (`npm install @pk/ui@latest`)
- [ ] 查看 GitHub Releases
- [ ] 通知团队成员

---

## 🎯 版本规范

遵循 [Semantic Versioning](https://semver.org/)：

### Patch (0.0.x)

**用于：** Bug 修复、文档更新、性能优化

**示例：**

```
fix(ui): 修复 Button 点击事件在移动端不响应
docs(ui): 更新 Button 组件文档
perf(hooks): 优化 useMount 性能
```

### Minor (0.x.0)

**用于：** 新功能、新组件、向后兼容的改进

**示例：**

```
feat(ui): 添加 Input 组件
feat(hooks): 添加 useDebounce hook
feat(ui): Button 支持 dark mode
```

### Major (x.0.0)

**用于：** 破坏性变更、API 重构、移除废弃功能

**示例：**

```
feat(ui)!: 重构 Button API，移除 deprecated props
feat(hooks)!: useMount 参数改为对象形式
```

**注意：** 在 1.0.0 之前，可以在 minor 版本中包含破坏性变更。

---

## 📦 发布多个包

### 场景 1：同时更新多个包

```bash
pnpm changeset

# 选择多个包
✔ Which packages would you like to include?
  ✔ @pk/ui
  ✔ @pk/hooks

# 分别选择版本
✔ @pk/ui → minor
✔ @pk/hooks → minor

# 统一描述
Summary: Added Input component and useInput hook
```

### 场景 2：只更新部分包

```bash
pnpm changeset

# 只选择变更的包
✔ Which packages would you like to include?
  ✔ @pk/ui
  ✘ @pk/hooks
  ✘ @pk/utils
```

---

## 🐛 常见问题

### 1. 发布失败：401 Unauthorized

**原因：** npm 认证失败

**解决：**

```bash
# 重新登录
npm logout
npm login

# 验证
npm whoami
```

### 2. 发布失败：403 Forbidden

**原因：** 没有包的发布权限

**解决：**

- 确保你是包的 owner 或 collaborator
- 在 npm 网站检查包权限
- 联系包的 owner 添加你的权限

### 3. 发布失败：包名已存在

**原因：** 包名在 npm 上已被占用

**解决：**

- 修改 package.json 中的包名
- 使用 scoped 包名（如 `@your-org/ui`）

### 4. Git push 被拒绝

**原因：** 远程分支有新提交

**解决：**

```bash
git pull --rebase origin main
git push --follow-tags
```

### 5. Changeset 命令找不到

**原因：** changesets 未安装

**解决：**

```bash
pnpm add -D -w @changesets/cli
```

### 6. 版本号没有更新

**原因：** 没有 changeset 文件

**解决：**

```bash
# 查看 changesets
ls .changeset/

# 添加 changeset
pnpm changeset
```

### 7. CHANGELOG 没有生成

**原因：** changeset 配置问题

**解决：**
检查 `.changeset/config.json`：

```json
{
  "changelog": "@changesets/cli/changelog"
}
```

---

## 🔍 验证发布

### 在 npm 上验证

```bash
# 查看包信息
npm info @pk/ui
npm info @pk/hooks
npm info @pk/utils

# 查看所有版本
npm view @pk/ui versions
```

### 在项目中测试

```bash
# 创建测试项目
mkdir test-install
cd test-install
npm init -y

# 安装最新版本
npm install @pk/ui @pk/hooks @pk/utils

# 验证版本
npm list @pk/ui
```

### 测试导入

```javascript
// test.mjs
import { useMount } from '@pk/hooks';
import { Button } from '@pk/ui';
import '@pk/ui/style.css';
import { log } from '@pk/utils';

console.log('✅ All packages imported successfully');
```

```bash
node test.mjs
```

---

## 📚 参考资料

- [Changesets 官方文档](https://github.com/changesets/changesets)
- [Semantic Versioning](https://semver.org/)
- [npm 发布指南](https://docs.npmjs.com/cli/v8/commands/npm-publish)
- [GitHub Actions 文档](https://docs.github.com/en/actions)

---

## 💡 最佳实践

### 1. 频繁添加 Changesets

每个 PR 都应该包含对应的 changeset，不要等到发布时才添加。

### 2. 描述要详细

```
❌ Fixed bug
✅ Fixed Button not responding to click events on iOS Safari
```

### 3. 小步快跑

频繁发布小版本，而不是憋大版本。

### 4. 使用语义化版本

严格遵循 semver 规范，让用户了解变更的影响。

### 5. 测试后再发布

```bash
# 发布前的完整测试
pnpm run lint:all
pnpm run build
pnpm test  # 如果有测试
```

### 6. 记录发布日志

在 CHANGELOG 中详细记录每次变更，方便用户了解更新内容。

---

## 📧 获取帮助

如果在发布过程中遇到问题：

1. 查看本文档的[常见问题](#常见问题)部分
2. 查看 [Changesets 文档](https://github.com/changesets/changesets)
3. 联系项目维护者

---

**祝发布顺利！** 🎉
