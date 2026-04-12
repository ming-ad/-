-- 创建数据库
CREATE DATABASE IF NOT EXISTS learning_progress DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE learning_progress;

-- 创建员工表
CREATE TABLE IF NOT EXISTS employee (
    id INT PRIMARY KEY AUTO_INCREMENT COMMENT '员工ID',
    name VARCHAR(100) NOT NULL COMMENT '员工姓名',
    email VARCHAR(100) NOT NULL COMMENT '员工邮箱',
    department VARCHAR(100) COMMENT '部门',
    learning_progress DOUBLE DEFAULT 0.0 COMMENT '学习进度',
    active BOOLEAN DEFAULT TRUE COMMENT '是否活跃',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='员工表';

-- 创建课程表
CREATE TABLE IF NOT EXISTS course (
    id INT PRIMARY KEY AUTO_INCREMENT COMMENT '课程ID',
    name VARCHAR(200) NOT NULL COMMENT '课程名称',
    description TEXT COMMENT '课程描述',
    category VARCHAR(100) COMMENT '课程分类',
    difficulty VARCHAR(50) COMMENT '课程难度',
    completion_rate DOUBLE DEFAULT 0.0 COMMENT '完成率',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='课程表';

-- 创建学习记录关联表
CREATE TABLE IF NOT EXISTS employee_course (
    id INT PRIMARY KEY AUTO_INCREMENT COMMENT '记录ID',
    employee_id INT NOT NULL COMMENT '员工ID',
    course_id INT NOT NULL COMMENT '课程ID',
    progress DOUBLE DEFAULT 0.0 COMMENT '学习进度',
    completed BOOLEAN DEFAULT FALSE COMMENT '是否完成',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (employee_id) REFERENCES employee(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES course(id) ON DELETE CASCADE,
    UNIQUE KEY unique_employee_course (employee_id, course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='员工课程关联表';

-- 插入示例数据
-- 插入员工数据
INSERT INTO employee (name, email, department, learning_progress, active) VALUES
('张三', 'zhangsan@example.com', '技术部', 85.5, TRUE),
('李四', 'lisi@example.com', '市场部', 60.0, TRUE),
('王五', 'wangwu@example.com', '人事部', 90.0, FALSE),
('赵六', 'zhaoliu@example.com', '技术部', 75.5, TRUE),
('钱七', 'qianqi@example.com', '销售部', 50.0, TRUE);

-- 插入课程数据
INSERT INTO course (name, description, category, difficulty, completion_rate) VALUES
('Java基础入门', 'Java语言基础课程，适合初学者', '编程', '初级', 80.0),
('Spring Boot实战', 'Spring Boot框架应用开发', '框架', '中级', 65.0),
('MySQL数据库', 'MySQL数据库管理和优化', '数据库', '初级', 70.0),
('Vue.js前端开发', 'Vue.js框架和前端开发', '前端', '中级', 75.0),
('Python数据分析', 'Python数据分析和可视化', '数据分析', '高级', 55.0);

-- 插入学习记录数据
INSERT INTO employee_course (employee_id, course_id, progress, completed) VALUES
(1, 1, 100.0, TRUE),
(1, 2, 80.0, FALSE),
(1, 3, 90.0, FALSE),
(2, 1, 70.0, FALSE),
(2, 4, 50.0, FALSE),
(3, 1, 100.0, TRUE),
(3, 2, 100.0, TRUE),
(3, 3, 100.0, TRUE),
(3, 4, 100.0, TRUE),
(3, 5, 100.0, TRUE),
(4, 1, 95.0, TRUE),
(4, 3, 85.0, FALSE),
(5, 4, 60.0, FALSE),
(5, 5, 40.0, FALSE);

-- 创建索引以提高查询性能
CREATE INDEX idx_employee_department ON employee(department);
CREATE INDEX idx_employee_active ON employee(active);
CREATE INDEX idx_course_category ON course(category);
CREATE INDEX idx_course_difficulty ON course(difficulty);
CREATE INDEX idx_employee_course_employee ON employee_course(employee_id);
CREATE INDEX idx_employee_course_course ON employee_course(course_id);
CREATE INDEX idx_employee_course_progress ON employee_course(progress);