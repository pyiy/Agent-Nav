// Lightweight zero-dependency Mandarin Pinyin & initial-letter matching utility.
// Built-in syllable table covers all project catalog Hanzi + common tech/search vocabulary,
// with Intl.Collator ('zh-Hans-CN-u-co-pinyin') initial-letter fallback for unseen characters.

const SYLLABLE_CHAR_GROUPS = {
  a: '啊阿',
  ai: '爱埃艾碍挨哀矮',
  an: '安按暗案岸鞍',
  ang: '昂',
  ao: '奥傲熬凹澳',
  ba: '八把巴吧拔霸靶坝罢爸',
  bai: '白百摆败拜柏',
  ban: '版半班办般伴搬板颁扮',
  bang: '帮榜绑棒傍',
  bao: '包保报暴宝抱爆薄饱剥',
  bei: '备北倍被背杯贝悲碑卑',
  ben: '本奔笨',
  beng: '崩',
  bi: '比笔必避闭壁毕币碧蔽秘鼻彼逼',
  bian: '编边变便辩辨遍贬',
  biao: '标表飙',
  bie: '别',
  bin: '滨宾',
  bing: '并病兵冰屏饼',
  bo: '播博波拨剥泊勃驳',
  bu: '不部步布补捕步',
  ca: '擦',
  cai: '材采裁彩才猜财踩菜',
  can: '参残餐惨灿',
  cang: '仓藏苍舱',
  cao: '草操槽糙',
  ce: '策测侧册',
  ceng: '层曾',
  cha: '查插叉差茶察',
  chai: '拆',
  chan: '产阐颤',
  chang: '长常场厂畅尝偿',
  chao: '超朝潮抄炒',
  che: '车彻撤扯',
  chen: '沉陈称晨趁尘辰',
  cheng: '成程承称城呈诚澄乘惩撑',
  chi: '持池尺吃迟赤齿',
  chong: '重充冲虫崇',
  chou: '筹抽仇丑',
  chu: '出初处除储触础厨',
  chuan: '传穿串船喘',
  chuang: '创窗床闯',
  chui: '垂吹锤',
  chun: '纯春唇',
  chuo: '戳',
  ci: '次词此刺磁辞瓷赐',
  cong: '从聪丛匆',
  cou: '凑',
  cu: '粗促簇醋',
  cuan: '窜',
  cui: '脆翠催',
  cun: '存村寸',
  cuo: '错措挫',
  da: '大打达搭答',
  dai: '代带待袋戴贷呆',
  dan: '单但担淡弹诞丹胆旦蛋',
  dang: '当档党荡',
  dao: '到导道倒岛刀盗',
  de: '的得德',
  deng: '等登灯邓',
  di: '低地第底递滴的弟敌蒂帝',
  dian: '点电典垫淀殿店颠',
  diao: '调掉吊雕',
  die: '迭叠跌碟',
  ding: '定钉顶订丁鼎',
  diu: '丢',
  dong: '动东洞懂冻冬董',
  dou: '都斗抖豆陡',
  du: '度读独督杜堵毒渡赌',
  duan: '端段断短锻',
  dui: '对堆队兑',
  dun: '盾顿蹲吨',
  duo: '多朵夺躲舵',
  e: '额恶鹅俄扼阿',
  en: '恩',
  er: '而二耳尔儿',
  fa: '发法乏罚阀',
  fan: '繁范反返翻番凡烦泛贩',
  fang: '方放防访房仿芳',
  fei: '非飞费废肥菲肺',
  fen: '分份纷粉奋愤',
  feng: '风丰峰封蜂缝疯逢凤',
  fo: '佛',
  fou: '否',
  fu: '服付复副附富负符浮福府辅父幅腹腐覆扶赋伏',
  ga: '嘎',
  gai: '改该概盖钙',
  gan: '干感敢赶甘杆肝',
  gang: '刚岗纲港钢',
  gao: '高告搞稿膏',
  ge: '个各格隔割歌革阁哥',
  gei: '给',
  gen: '根跟',
  geng: '更耕颈',
  gong: '工公功共攻供宫恭',
  gou: '构够沟购狗勾',
  gu: '固故顾估鼓古骨谷股孤',
  gua: '挂刮瓜寡',
  guai: '怪拐乖',
  guan: '关管观贯馆惯冠灌罐官',
  guang: '光广逛',
  gui: '规归轨硅鬼贵柜桂',
  gun: '滚',
  guo: '过国果郭锅',
  ha: '哈',
  hai: '海还害孩骇',
  han: '函涵含寒汗汉旱喊',
  hang: '行航',
  hao: '好号毫耗豪浩',
  he: '和合核何盒河贺喝荷',
  hei: '黑',
  hen: '痕很狠恨',
  heng: '衡横恒',
  hong: '宏红洪鸿轰虹',
  hou: '后候厚猴喉',
  hu: '护互呼户湖虎胡糊弧乎',
  hua: '化画划话花华滑哗',
  huai: '坏怀淮',
  huan: '还换环缓唤幻欢患',
  huang: '黄慌皇荒晃簧',
  hui: '会汇恢绘回挥毁灰慧辉悔',
  hun: '混魂婚浑',
  huo: '或活获火货伙豁',
  ji: '机集基及极级即记计技迹纪际寄季既继击激积挤几己辑距济',
  jia: '加架假家价佳夹甲嘉',
  jian: '建件间简监剪兼健见渐鉴键尖坚肩剑检减践茧荐',
  jiang: '将降讲江疆奖浆',
  jiao: '交教较角焦校胶脚骄酵',
  jie: '接解界阶节结借洁截杰街姐捷介',
  jin: '进近仅金禁紧尽劲今津巾谨浸',
  jing: '精经境静镜净竞警径京景惊晶',
  jiong: '窘',
  jiu: '就久旧九救究酒纠',
  ju: '具据局聚句矩拒巨居举剧俱',
  juan: '卷捐圈倦',
  jue: '决绝觉掘角',
  jun: '均军君俊菌',
  ka: '卡喀咖',
  kai: '开凯慨楷',
  kan: '看刊堪砍勘槛',
  kang: '康抗',
  kao: '靠考烤',
  ke: '可科克客课刻颗壳渴',
  ken: '肯恳',
  keng: '坑',
  kong: '控空恐孔',
  kou: '口扣抠',
  ku: '库苦酷哭枯裤',
  kua: '跨夸',
  kuai: '快块会',
  kuan: '宽款',
  kuang: '框况矿狂',
  kui: '亏愧馈溃',
  kun: '捆困昆',
  kuo: '扩括阔',
  la: '拉垃啦喇辣',
  lai: '来赖莱',
  lan: '栏拦蓝懒览兰烂缆',
  lang: '廊朗浪狼',
  lao: '老劳牢捞',
  le: '乐了勒',
  lei: '类累雷勒泪',
  leng: '冷棱',
  li: '离理力历立例利粒里丽励厘粝',
  lian: '联连练炼廉链脸恋敛',
  liang: '亮量两良粮凉梁',
  liao: '料聊辽疗了',
  lie: '列裂劣猎',
  lin: '林临邻淋',
  ling: '灵零领令另龄凌铃',
  liu: '流留六刘柳浏',
  long: '拢龙隆笼垄',
  lou: '陋漏露楼',
  lu: '路录陆滤露鲁卢炉',
  luan: '乱卵',
  lue: '略掠',
  lun: '论轮伦沦',
  luo: '落络逻罗螺裸',
  lv: '率绿律虑旅履滤侣',
  ma: '码马吗妈麻骂',
  mai: '脉迈买卖麦埋',
  man: '漫慢满曼蛮',
  mang: '盲忙茫芒',
  mao: '貌猫毛矛帽茂贸锚',
  me: '么',
  mei: '每美媒没枚梅眉魅',
  men: '门们闷',
  meng: '萌梦盟猛蒙',
  mi: '密秘米迷谜蜜',
  mian: '面免棉眠缅',
  miao: '描秒妙瞄庙',
  mie: '灭',
  min: '敏民皿',
  ming: '明名命鸣铭',
  mo: '模摩默墨磨膜魔抹末莫',
  mou: '某谋',
  mu: '目母木幕墓慕牧募',
  na: '那拿纳哪呐',
  nai: '耐奶奈',
  nan: '难南男',
  nao: '脑闹恼',
  ne: '呢',
  nei: '内',
  nen: '嫩',
  neng: '能',
  ni: '你拟匿逆泥尼',
  nian: '念年粘',
  niao: '鸟',
  nie: '捏',
  nin: '您',
  ning: '凝宁',
  niu: '牛扭纽',
  nong: '浓农弄',
  nu: '怒努奴',
  nuan: '暖',
  nue: '虐',
  nuo: '诺挪',
  nv: '女',
  o: '哦',
  ou: '欧偶呕耦',
  pa: '爬怕帕',
  pai: '排拍派牌',
  pan: '盘判攀盼叛',
  pang: '庞旁胖',
  pao: '跑抛炮泡袍',
  pei: '配陪培赔佩',
  pen: '喷盆',
  peng: '碰朋棚膨',
  pi: '批辟皮疲匹偏脾',
  pian: '篇片偏便骗',
  piao: '漂票飘',
  pie: '撇',
  pin: '品频拼贫聘',
  ping: '平屏评凭瓶苹',
  po: '破迫坡泼颇',
  pou: '剖',
  pu: '普谱瀑铺朴扑葡',
  qi: '其器起期启齐企奇七契歧弃气妻旗棋',
  qia: '恰卡',
  qian: '前签千迁浅欠潜嵌谦钱牵遣',
  qiang: '强墙抢枪腔',
  qiao: '桥敲巧悄壳',
  qie: '切且窃',
  qin: '侵亲勤琴',
  qing: '轻清请倾情晴青庆擎',
  qiong: '穷',
  qiu: '球求秋',
  qu: '区去取趋曲驱趣渠',
  quan: '全权圈泉劝拳',
  que: '确缺却雀',
  qun: '群裙',
  ran: '然燃染',
  rang: '让攘',
  rao: '扰绕',
  re: '热惹',
  ren: '人认任忍刃仁',
  reng: '仍扔',
  ri: '日',
  rong: '容融荣冗溶',
  rou: '柔肉',
  ru: '如入乳辱儒',
  ruan: '软',
  rui: '瑞锐',
  run: '润',
  ruo: '弱若',
  sa: '撒洒萨',
  sai: '赛塞',
  san: '三散伞',
  sang: '桑丧',
  sao: '扫骚',
  se: '色涩塞',
  sen: '森',
  seng: '僧',
  sha: '沙杀刹傻',
  shai: '筛晒',
  shan: '善山删闪扇杉衫',
  shang: '上商伤赏尚',
  shao: '少稍烧哨',
  she: '设涉社射舍蛇舌',
  shen: '深身审神申伸渗甚慎',
  sheng: '生升省声胜圣剩盛昇',
  shi: '是实使式时示事识施试师十世失市适室视石史势食饰始矢士',
  shou: '手收首守售授受寿瘦兽',
  shu: '数术书输树属熟舒述署束鼠蔬枢梳',
  shua: '刷耍',
  shuai: '衰率甩帅',
  shuan: '栓',
  shuang: '双爽',
  shui: '水谁税睡',
  shun: '顺瞬',
  shuo: '说硕',
  si: '思四似丝司私死斯撕',
  song: '松送宋颂讼',
  sou: '搜艘',
  su: '速素苏诉宿塑俗溯',
  suan: '算酸',
  sui: '随碎隧虽岁',
  sun: '损孙',
  suo: '所索缩锁琐梭',
  ta: '他它她塔踏塌',
  tai: '台态太泰抬',
  tan: '探谈炭坦弹坛叹贪',
  tang: '堂躺糖汤唐塘',
  tao: '套讨逃桃陶涛',
  te: '特',
  teng: '腾疼藤',
  ti: '体提题替梯踢剔',
  tian: '天添田甜填',
  tiao: '条跳调挑',
  tie: '贴铁',
  ting: '停听庭厅挺亭',
  tong: '同通统痛童铜筒',
  tou: '透头投偷',
  tu: '图突土吐徒涂途',
  tuan: '团',
  tui: '推退腿',
  tun: '吞豚屯',
  tuo: '托脱拖妥拓',
  wa: '挖蛙瓦娃',
  wai: '外歪',
  wan: '完万玩晚弯碗挽',
  wang: '网往忘望王旺',
  wei: '为维微位未唯委威卫尾围危味伪违伟',
  wen: '文问稳闻温吻',
  weng: '翁',
  wo: '我握窝卧',
  wu: '无物务误五污伍武舞雾屋',
  xi: '系息细习析吸西戏希席昔喜洗晰隙',
  xia: '下夏狭吓峡',
  xian: '现先线显限鲜闲献险仙贤弦陷衔',
  xiang: '向项想相响像详享香乡箱象',
  xiao: '小效销消笑校晓肖',
  xie: '写协些谢械携歇斜泄鞋谐卸',
  xin: '新信心欣辛薪芯',
  xing: '行型性形兴星省醒幸姓',
  xiong: '兄胸雄熊',
  xiu: '修秀休袖臭',
  xu: '需续虚序许须叙蓄徐绪',
  xuan: '选宣旋悬渲',
  xue: '学雪血削',
  xun: '训迅询寻循巡讯',
  ya: '亚压雅牙芽鸭',
  yan: '研验严言演延颜眼掩厌烟盐沿岩燕衍',
  yang: '样阳洋扬养氧央',
  yao: '要遥约药腰咬耀钥摇',
  ye: '页业也夜野叶液耶',
  yi: '一以已意易移议译依异亿艺遗疑仪宜亦抑忆义益',
  yin: '引因音隐阴印银饮',
  ying: '应影英营硬迎映盈鹰',
  yong: '用永拥庸臃勇涌',
  you: '有由优友游右又邮诱幼油',
  yu: '与于语域预余遇愈雨欲玉育娱誉予舆',
  yuan: '元源原远圆愿园院员缘',
  yue: '约越乐月阅悦跃',
  yun: '云运允晕孕',
  za: '杂砸',
  zai: '在再载灾栽',
  zan: '暂赞',
  zang: '藏脏葬',
  zao: '造早噪遭燥',
  ze: '则责择泽',
  zei: '贼',
  zen: '怎',
  zeng: '增赠',
  zha: '扎炸渣闸栅',
  zhai: '摘窄债寨',
  zhan: '展站战占斩栈粘',
  zhang: '长张章掌账障涨',
  zhao: '找照召招着朝兆罩',
  zhe: '这者着折哲遮',
  zhen: '真针诊阵振镇震珍',
  zheng: '正整争政证征症',
  zhi: '智之支制只知指直质置治值执纸志职植止致织至',
  zhong: '中终重种众忠钟肿',
  zhou: '周轴洲州舟骤',
  zhu: '主注助驻著柱祝筑猪逐',
  zhua: '抓爪',
  zhuai: '拽',
  zhuan: '专转传撰砖赚',
  zhuang: '装状壮撞庄',
  zhui: '追坠缀',
  zhun: '准',
  zhuo: '桌卓捉着',
  zi: '自字资子仔紫渍',
  zong: '总综纵宗踪',
  zou: '走奏',
  zu: '组足阻祖族租',
  zuan: '钻',
  zui: '最罪嘴醉',
  zun: '尊遵',
  zuo: '作做左坐座',
}

const CHAR_TO_PINYINS = new Map()
for (const [syllable, chars] of Object.entries(SYLLABLE_CHAR_GROUPS)) {
  for (const ch of chars) {
    const existing = CHAR_TO_PINYINS.get(ch)
    if (existing) {
      if (!existing.includes(syllable)) existing.push(syllable)
    } else {
      CHAR_TO_PINYINS.set(ch, [syllable])
    }
  }
}

// Initial-letter boundary fallback for rare Hanzi outside SYLLABLE_CHAR_GROUPS.
const PINYIN_COLLATOR =
  typeof Intl !== 'undefined' && Intl.Collator
    ? new Intl.Collator('zh-Hans-CN-u-co-pinyin')
    : null

const INITIAL_BOUNDARIES = [
  ['a', '阿'],
  ['b', '八'],
  ['c', '擦'],
  ['d', '搭'],
  ['e', '蛾'],
  ['f', '发'],
  ['g', '噶'],
  ['h', '哈'],
  ['j', '击'],
  ['k', '喀'],
  ['l', '垃'],
  ['m', '妈'],
  ['n', '拿'],
  ['o', '哦'],
  ['p', '啪'],
  ['q', '期'],
  ['r', '然'],
  ['s', '撒'],
  ['t', '他'],
  ['w', '挖'],
  ['x', '吸'],
  ['y', '压'],
  ['z', '匝'],
]

function fallbackInitial(char) {
  if (!PINYIN_COLLATOR) return ''
  let matched = ''
  for (const [letter, anchor] of INITIAL_BOUNDARIES) {
    if (PINYIN_COLLATOR.compare(char, anchor) >= 0) {
      matched = letter
    } else {
      break
    }
  }
  return matched
}

export function getCharPinyins(char) {
  if (CHAR_TO_PINYINS.has(char)) {
    return CHAR_TO_PINYINS.get(char)
  }
  if (/[\u4e00-\u9fff]/.test(char)) {
    const init = fallbackInitial(char)
    return init ? [init] : []
  }
  return []
}

export function extractPinyinFields(input = '') {
  const text = String(input || '')
  if (!text) return { full: '', compact: '', initials: '', variants: [] }

  const primarySyllables = []
  const primaryInitials = []
  const extraVariants = []
  let asciiBuffer = ''

  const flushAscii = () => {
    if (!asciiBuffer) return
    const word = asciiBuffer.toLowerCase()
    primarySyllables.push(word)
    primaryInitials.push(word[0])
    asciiBuffer = ''
  }

  for (const ch of text) {
    if (/[a-zA-Z0-9]/.test(ch)) {
      asciiBuffer += ch
      continue
    }
    flushAscii()
    const pinyins = getCharPinyins(ch)
    if (pinyins.length) {
      primarySyllables.push(pinyins[0])
      primaryInitials.push(pinyins[0][0])
      if (pinyins.length > 1) {
        extraVariants.push(...pinyins.slice(1))
      }
    }
  }
  flushAscii()

  const full = primarySyllables.join(' ')
  const compact = primarySyllables.join('')
  const initials = primaryInitials.join('')

  return {
    full,
    compact,
    initials,
    variants: extraVariants,
  }
}

export function normalizePinyinQuery(query = '') {
  return String(query || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

export function matchesPinyin(text = '', query = '') {
  const q = normalizePinyinQuery(query)
  if (!q) return false

  const rawText = String(text || '')
  const { full, compact, initials } = extractPinyinFields(rawText)
  if (!compact && !initials) return false

  if (compact.includes(q) || initials.includes(q)) return true

  // Check polyphonic combinations when characters have multiple readings (e.g. xing/hang, zhong/chong).
  if (full) {
    const chars = [...rawText]
    const hasPolyphone = chars.some((ch) => getCharPinyins(ch).length > 1)
    if (hasPolyphone) {
      let altSyllables = ['']
      let altInitials = ['']
      for (const ch of chars) {
        const list = /[a-zA-Z0-9]/.test(ch) ? [ch.toLowerCase()] : getCharPinyins(ch)
        if (!list.length) continue
        const nextSyl = []
        const nextInit = []
        for (const s of list.slice(0, 2)) {
          for (const prev of altSyllables) nextSyl.push(prev + s)
          for (const prev of altInitials) nextInit.push(prev + s[0])
        }
        altSyllables = nextSyl.slice(0, 16)
        altInitials = nextInit.slice(0, 16)
      }
      if (altSyllables.some((s) => s.includes(q)) || altInitials.some((i) => i.includes(q))) {
        return true
      }
    }
  }

  return false
}
