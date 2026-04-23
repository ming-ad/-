# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

这是一个学习进度管理系统，采用前后端分离架构：
- **后端**：Spring Boot 2.7.15 + Spring Data JPA + MySQL
- **前端**：Vue 3 + Vite + Vant UI + Pinia + Vue Router

## Repository Structure

```
spring-boot-learning-progress/
├── frontend/                 # 前端项目
│   ├── src/
│   │   ├── components/      # 组件
│   │   ├── views/           # 页面视图
│   │   ├── router/          # 路由配置
│   │   ├── stores/          # Pinia 状态管理
│   │   └── assets/          # 静态资源
│   ├── public/              # 公开资源（图片放在这里）
│   ├── vite.config.js       # Vite 配置
│   └── package.json
├── src/                     # 后端项目
│   └── main/java/com/learning/
│       ├── entity/          # JPA 实体类
│       ├── repository/      # 数据访问层
│       ├── service/         # 业务逻辑层
│       └── controller/      # API 控制器
├── init.sql                 # 数据库初始化脚本
└── pom.xml                  # Maven 配置
```

## Common Commands

### Backend (Spring Boot)

```bash
# 编译项目
mvn clean compile

# 运行项目
mvn spring-boot:run

# 打包项目
mvn clean package
```

### Frontend (Vue 3)

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器（端口 3000）
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## Key Architecture Details

### API Endpoints

后端 API 基础路径：`http://localhost:8080/learning-progress/api`

**员工管理** (`/api/employees`)
- `GET /list` - 获取所有员工
- `GET /{id}` - 获取员工详情
- `GET /search?name=xxx` - 搜索员工
- `POST /add` - 添加员工
- `PUT /{id}` - 更新员工
- `DELETE /{id}` - 删除员工
- `GET /rankings` - 获取学习排行榜
- `GET /department-stats` - 获取部门统计
- `GET /stats` - 获取员工统计数据

**课程管理** (`/api/courses`)
- `GET /list` - 获取所有课程
- `GET /{id}` - 获取课程详情
- `GET /search?name=xxx` - 搜索课程
- `POST /add` - 添加课程
- `PUT /{id}` - 更新课程
- `DELETE /{id}` - 删除课程
- `GET /stats` - 获取课程统计
- `GET /category/{category}` - 按分类获取课程
- `GET /difficulty/{difficulty}` - 按难度获取课程

### Frontend Routing

前端有两套路由系统：
1. **管理端路由**：`/master/*` - 学员管理、课程管理、统计、排行榜
2. **员工端路由**：`/employee/*` - 学习平台首页、我的课程、学习地图、个人中心等

### Data Models

**Employee (员工)**
- id, name, email, department, active, learningProgress

**Course (课程)**
- id, name, description, category, difficulty, totalHours, completionRate

### Database Setup

1. 创建数据库：执行 `init.sql`
2. 默认配置：
   - 数据库名：`learning_progress`
   - 用户名：`root`
   - 密码：`root`
   - 端口：`3306`

### Frontend Dev Server Proxy

Vite 代理配置（`frontend/vite.config.js`）：
- `/api` 请求代理到 `http://localhost:8080/learning-progress/api`
- 前端端口：3000

### Static Assets

- 图片放在 `frontend/public/images/` 目录
- 在代码中通过 `/images/xxx.jpg` 引用（不要使用 `@/assets/images/`）
