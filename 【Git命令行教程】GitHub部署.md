# 🚀 使用Git命令行上传到GitHub - 详细教程

## 📋 准备工作

### 第1步：安装Git（如果还没安装）

1. **检查是否已安装Git**
   - 打开PowerShell或命令提示符
   - 输入：`git --version`
   - 如果显示版本号，说明已安装，跳到第2步
   - 如果提示"不是内部或外部命令"，需要安装

2. **下载安装Git**
   - 访问：https://git-scm.com/download/win
   - 下载Windows版本
   - 双击安装，一路"Next"即可（使用默认设置）
   - 安装完成后重启PowerShell

---

## 🌐 第2步：创建GitHub仓库

1. **注册/登录GitHub**
   - 访问：https://github.com
   - 如果没账号，点击"Sign up"注册（免费）
   - 如果有账号，直接登录

2. **创建新仓库**
   - 登录后，点击右上角的 ➕ 号
   - 选择"New repository"
   - 填写信息：
     ```
     Repository name: skill-gomoku  （仓库名称，可以自定义）
     Description: 技能五子棋游戏 （描述，可选）
     Public: 选择这个（公开，才能用GitHub Pages）
     不要勾选 "Add a README file"
     ```
   - 点击"Create repository"

3. **复制仓库地址**
   - 创建完成后，你会看到一个页面
   - 找到这个地址（类似）：
     ```
     https://github.com/你的用户名/skill-gomoku.git
     ```
   - **复制这个地址**（等会要用）

---

## 💻 第3步：使用Git命令上传

### 方法A：在项目文件夹中打开PowerShell

1. **打开项目文件夹**
   - 在文件资源管理器中，进入：`C:\Users\26659\Desktop\cursor`

2. **在文件夹空白处，按住 Shift + 右键**
   - 选择"在此处打开PowerShell窗口"或"在此处打开命令窗口"

3. **依次执行以下命令**

---

### 🔧 Git命令详解（复制粘贴执行）

#### 命令1：初始化Git仓库
```bash
git init
```
**解释**：在当前文件夹创建一个Git仓库  
**预期结果**：显示"Initialized empty Git repository in..."

---

#### 命令2：配置用户信息（第一次使用需要）
```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@example.com"
```
**解释**：设置你的Git身份信息  
**注意**：把引号里的内容改成你的实际信息  
**例如**：
```bash
git config --global user.name "Zhang San"
git config --global user.email "zhangsan@gmail.com"
```

---

#### 命令3：添加所有文件到Git
```bash
git add .
```
**解释**：把所有文件添加到Git暂存区  
**预期结果**：没有输出表示成功  
**注意**：别忘了那个点 `.`

---

#### 命令4：提交更改
```bash
git commit -m "Initial commit: 技能五子棋游戏"
```
**解释**：提交文件，并添加说明信息  
**预期结果**：显示多少个文件被提交

---

#### 命令5：重命名分支为main
```bash
git branch -M main
```
**解释**：把默认分支改名为main（GitHub新标准）  
**预期结果**：没有输出表示成功

---

#### 命令6：连接到GitHub仓库
```bash
git remote add origin https://github.com/你的用户名/skill-gomoku.git
```
**解释**：把本地仓库连接到GitHub远程仓库  
**重要**：把网址改成你在第2步复制的地址！  
**例如**：
```bash
git remote add origin https://github.com/zhangsan/skill-gomoku.git
```

---

#### 命令7：推送到GitHub
```bash
git push -u origin main
```
**解释**：把本地文件上传到GitHub  
**第一次推送可能会弹出登录窗口**：
- 选择"Sign in with your browser"（浏览器登录）
- 在浏览器中登录GitHub
- 授权完成后自动返回

**预期结果**：
```
Enumerating objects: 10, done.
Counting objects: 100% (10/10), done.
...
To https://github.com/你的用户名/skill-gomoku.git
 * [new branch]      main -> main
```

---

## 🎉 完整命令流程（一次性复制）

如果你已经配置过Git用户信息，可以直接复制这些命令：

```bash
# 1. 初始化Git仓库
git init

# 2. 添加所有文件
git add .

# 3. 提交文件
git commit -m "Initial commit: 技能五子棋游戏"

# 4. 重命名分支
git branch -M main

# 5. 连接GitHub（记得改成你的仓库地址！）
git remote add origin https://github.com/你的用户名/skill-gomoku.git

# 6. 推送到GitHub
git push -u origin main
```

---

## 🌍 第4步：启用GitHub Pages

上传成功后，让网站上线：

1. **进入仓库设置**
   - 在GitHub仓库页面，点击"Settings"（设置）

2. **找到Pages设置**
   - 在左侧菜单，向下滚动找到"Pages"
   - 点击"Pages"

3. **配置Pages**
   - Source（来源）：选择"Deploy from a branch"
   - Branch（分支）：选择"main"
   - 文件夹：选择"/ (root)"
   - 点击"Save"（保存）

4. **等待部署**
   - 等待1-2分钟
   - 刷新页面
   - 顶部会显示你的网站地址：
     ```
     Your site is live at https://你的用户名.github.io/skill-gomoku/
     ```

5. **测试访问**
   - 点击这个链接
   - 如果能正常玩游戏，说明成功！

---

## 🔄 以后如何更新游戏？

修改游戏后，用这3个命令更新：

```bash
# 1. 添加修改的文件
git add .

# 2. 提交修改
git commit -m "更新游戏内容"

# 3. 推送到GitHub
git push
```

等待1-2分钟，网站会自动更新！

---

## 🆘 常见问题解决

### 问题1：git命令不存在
```
'git' 不是内部或外部命令
```
**解决**：
- 重新安装Git：https://git-scm.com/download/win
- 安装后重启PowerShell

---

### 问题2：push时要求登录
```
Username for 'https://github.com': 
```
**解决方法1**（推荐）：
- 输入你的GitHub用户名
- 密码处输入Personal Access Token（不是GitHub密码）
- 创建Token：GitHub → Settings → Developer settings → Personal access tokens → Generate new token
- 权限选择"repo"
- 复制生成的token，粘贴到密码处

**解决方法2**：
- 会弹出浏览器登录窗口
- 在浏览器中登录GitHub
- 授权后自动完成

---

### 问题3：已经执行过git init
```
Reinitialized existing Git repository
```
**解决**：没问题，继续执行后续命令

---

### 问题4：remote origin已存在
```
fatal: remote origin already exists
```
**解决**：先删除再添加
```bash
git remote remove origin
git remote add origin https://github.com/你的用户名/skill-gomoku.git
```

---

### 问题5：push被拒绝
```
Updates were rejected because the remote contains work that you do not have locally
```
**解决**：
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

### 问题6：中文文件名显示为数字
**解决**：
```bash
git config --global core.quotepath false
```

---

## 📊 Git命令速查表

| 命令 | 作用 | 使用场景 |
|------|------|----------|
| `git init` | 初始化仓库 | 第一次创建项目 |
| `git add .` | 添加所有文件 | 提交前 |
| `git commit -m "说明"` | 提交更改 | 添加文件后 |
| `git push` | 推送到GitHub | 上传文件 |
| `git status` | 查看状态 | 检查修改 |
| `git log` | 查看历史 | 查看提交记录 |
| `git pull` | 拉取更新 | 同步代码 |

---

## 🎯 完整流程图

```
安装Git
  ↓
创建GitHub仓库
  ↓
复制仓库地址
  ↓
打开项目文件夹PowerShell
  ↓
执行7个Git命令
  ↓
登录GitHub授权（如果需要）
  ↓
等待上传完成
  ↓
在GitHub仓库设置中启用Pages
  ↓
获得网站地址
  ↓
分享给全世界！🎉
```

---

## 💡 专业技巧

### 添加.gitignore（可选）
创建`.gitignore`文件，排除不需要的文件：
```
.DS_Store
Thumbs.db
*.log
node_modules/
```

### 查看远程仓库
```bash
git remote -v
```

### 查看提交历史
```bash
git log --oneline
```

---

## 🎊 恭喜完成！

你现在已经掌握了：
✅ Git的基本使用
✅ 上传项目到GitHub
✅ 使用GitHub Pages发布网站
✅ 专业的代码管理方式

你的游戏网址：
```
https://你的用户名.github.io/skill-gomoku/
```

快去分享给朋友吧！🚀🎮

