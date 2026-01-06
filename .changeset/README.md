# Changesets

你好！👋

这个文件夹是为 [changesets](https://github.com/changesets/changesets) 自动生成的，用于管理版本和变更日志。

## 如何使用

当你完成一个功能或修复后，运行：

```bash
pnpm changeset
```

按照提示选择：

1. 哪些包发生了变更
2. 变更类型（patch/minor/major）
3. 变更描述

这会在 `.changeset/` 目录创建一个新文件，提交时一起推送即可。

## 了解更多

- [Changesets 文档](https://github.com/changesets/changesets)
- [项目发布文档](../RELEASE.md)
