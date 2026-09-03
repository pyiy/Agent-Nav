// 当前站点唯一的数据基准。
// 不再根据环境变量切换数据，也不再回退到上游默认数据。
export { mockData } from './user_data/pyiy_agent_nav.js'

export const isUsingUserData = true
export const dataSource = 'src/mock/user_data/pyiy_agent_nav.js'
