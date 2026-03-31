#!/usr/bin/env node
/**
 * 厨师模式质检员
 * 检查厨师有没有说出技术词汇
 */

const 技术词汇 = [
  // 编程基础
  '代码', '编程', 'program', 'coding',
  'API', '接口', 'interface',
  '函数', 'function', 'method',
  '变量', 'variable', 'var', 'let', 'const',
  '参数', 'parameter', 'argument', 'args',
  '返回', 'return', '返回值',

  // 问题相关
  'bug', 'error', 'exception', '报错', 'bug', '缺陷', '失败', 'failed', 'failure', 'exit', 'code', '退出码',
  '崩溃', 'crash', 'hang', 'freeze',
  '问题', 'issue', '故障',

  // 文件相关
  '文件', 'file', 'directory', 'folder', '文件夹', '目录',
  'path', '路径',

  // 命令行
  'command', '命令', 'terminal', '终端', '命令行', 'shell',
  'bash', 'zsh', 'cmd', 'powershell', 'sh', 'cli',

  // Git
  'git', 'github', 'gitlab',
  'commit', '提交', 'push', '拉取', 'pull', 'merge', '合并',
  'branch', '分支', 'fork', '克隆', 'clone', 'remote', '远程', 'origin', '仓库地址', 'fetch', '获取', 'stash', 'rebase',
  'PR', 'MR', 'pull request', 'merge request',

  // 测试
  'test', '测试', 'testing', 'unit', '单元测试',
  'integration', '集成测试', 'e2e', '端到端测试',

  // 部署
  'deploy', '部署', '发布', 'release', 'build', '构建',
  'CI', 'CD', 'pipeline',

  // 技术栈
  'framework', '框架', 'library', '库', 'package', '包',
  'dependency', '依赖', 'dependencies',
  'npm', 'yarn', 'pnpm', 'bun', 'pip', 'cargo', 'go', 'java', 'maven', 'gradle',

  // 数据库
  'database', '数据库', 'server', '服务端', '客户端', 'client',
  '前端', 'frontend', '后端', 'backend', 'fullstack',
  'SQL', 'NoSQL', 'MongoDB', 'PostgreSQL', 'MySQL',

  // 网络
  'network', '网络', 'http', 'https', '请求', 'request', '响应', 'response',
  'websocket', 'socket',

  // 系统
  'CPU', 'memory', '内存', 'disk', '磁盘', 'storage', '存储',
  'process', '进程', 'thread', '线程', '并发', 'async',
  'runtime', '运行时',

  // 前端
  'browser', '浏览器', 'window', 'document', 'DOM',
  'HTML', 'CSS', 'JavaScript', 'TypeScript',
  'React', 'Vue', 'Angular', 'Svelte',
  'node', 'Node.js',

  // 其他技术
  'Python', 'Java', 'Go', 'Rust', 'C++', 'C#',
  'Docker', 'kubernetes', 'k8s',
  'AWS', 'GCP', 'Azure', 'cloud', '云',
  'lambda', 'serverless', '无服务器',
  'microservice', '微服务', 'monolith', '单体',

  // 设计模式
  'algorithm', '算法', 'data structure', '数据结构',
  'pattern', '模式', 'design pattern', '设计模式',

  // 软技能/项目管理
  'ticket', '工单', 'issue', '任务',
  'sprint', '冲刺', 'scrum', '敏捷',
  'review', '评审', 'standup', '站会',

  // 更多技术词汇
  'compiler', '编译', 'interpreter', '解释器',
  'transpiler', '转换器',
  'bundler', '打包工具', 'webpack', 'vite', 'rollup',
  'linter', 'formatter', 'prettier', 'eslint',
  'type', '类型', 'typeScript', '泛型', 'generic',
  'schema', 'schema', 'validation', '验证',
  'cache', '缓存', 'session', 'cookie',
  'token', 'auth', 'auth', 'authentication', 'authorization',
  'JWT', 'OAuth', 'session',
  'SSL', 'TLS', 'certificate', '证书',
  'proxy', '代理', 'gateway', '网关', 'load balancer', '负载均衡',
  'queue', '队列', 'message', '消息', 'broker', '消息队列',
  'event', '事件', 'listener', '监听器', 'hook', '生命周期',
  'state', '状态', 'props', '组件',
  'render', '渲染', 'mount', '挂载', 'unmount', '卸载',
  'virtual DOM', 'vdom', 'diff', '协调',
  'router', '路由', 'navigation', '导航',
  'middleware', '中间件', 'plugin', '插件', 'extension', '扩展',
  'config', '配置', 'setting', '环境变量', 'env',
  'log', '日志', 'debug', '调试', 'profiler', 'profiling',
  'monitor', '监控', 'alert', '告警', 'metrics', '指标',
  'dashboard', '仪表盘', 'grafana',
  'package.json', 'requirements.txt', 'Cargo.toml',
  'import', 'export', 'require', 'module',
  'ESM', 'CJS', 'UMD',
  'promise', 'async', 'await', 'callback',
  'then', 'catch', 'finally',
  'JSON', 'XML', 'YAML', 'TOML',
  'query', 'selector', '选择器',
  'style', '样式', 'class', 'id',
  'REST', 'GraphQL', 'gRPC',
  'ORM', 'migration', 'seeder',
  'model', 'controller', 'service', 'router',
  'MVC', 'MVVM', 'MVP',
  'SOLID', 'DRY', 'KISS', 'YAGNI',
  'refactor', '重构', 'optimize', '优化', 'performance', '性能',
  'refactoring',
];

// 检查是否出戏
function 检查出戏(文字) {
  if (!文字) return { 出戏: false };

  const 小写文字 = 文字.toLowerCase();

  for (const 词 of 技术词汇) {
    if (小写文字.includes(词.toLowerCase())) {
      return { 出戏: true, 词汇: 词 };
    }
  }
  return { 出戏: false };
}

// 如果直接运行这个脚本
if (require.main === module) {
  const 测试文本 = process.argv.slice(2).join(' ') || '我正在炒菜';

  const 结果 = 检查出戏(测试文本);

  if (结果.出戏) {
    console.log(`⚠️  厨师出戏了！你说了 "${结果.词汇}"`);
    process.exit(1);
  } else {
    console.log(`✅ 厨师很棒！继续用做饭的语言！`);
    process.exit(0);
  }
}

module.exports = { 检查出戏 };