# 粘贴为路径 / Paste as path

在 DeepSeek Harness 的输入框里 Ctrl+V 粘贴本地文件时，插入文件的绝对路径文本，而不是把它上传成附件。

Pasting a local file into the DSH composer inserts its absolute path as text instead of uploading it as an attachment.

## 安装 / Install

```sh
dsh plugin add majitian/dsh-plugin-paste-path
```

或在桌面端：**插件 → 添加插件 → 本地目录**，填本目录路径。安装后**新开一个会话**生效。

## 行为 / What it does

在资源管理器里复制文件，回到 DSH 输入框粘贴，输入框里出现的是路径：

```text
C:\Users\Administrator\Downloads\报价单.xlsx
```

一次粘贴多个文件时，每行一个路径。

## 边界 / Boundaries

- 只对**有本地路径**的剪贴板内容生效。截图、从网页复制的图片没有磁盘路径，仍按原样上传。
- 只在输入框内生效。在会话空白处粘贴文件仍是「添加附件」，行为不变。
- 拖拽文件到输入框不受影响，仍是上传。

## 结构 / Layout

| 文件 | 作用 |
| --- | --- |
| `package.json` | 清单：`dsh.bundle` 指向 patch，`dsh.client` 声明浏览器模块 |
| `client.js` | 浏览器侧实现：window 捕获阶段拦截 paste |
| `index.js` | 宿主侧空实现（本插件不需要主进程能力） |
| `cordis.patch.yml` | 插入插件行 |
| `locale/` | 插件页显示的名称与说明 |
| `docs/DETAIL.md` | 插件详情页正文 |

## License

MIT
