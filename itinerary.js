// 每日行程：修改这里的日期、时间、标题和说明。
const itineraryData = [
  {
    "date": "2027-01-16",
    "city": "交通",
    "title": "启程",
    "subtitle": "槟城 → 新加坡 → 济州岛",
    "notes": "原行程列出1月16日航班，具体时间及转机安排以机票为准。",
    "activities": [
      {
        "id": "d0a0",
        "time": "16:00",
        "title": "机场值机及出发准备",
        "kind": "suggested",
        "category": "航班",
        "detail": "建议预留时间，以实际机票为准。",
        "place": "Penang International Airport"
      },
      {
        "id": "d0a1",
        "time": "晚上",
        "title": "槟城飞往新加坡及济州岛",
        "kind": "planned",
        "category": "航班",
        "detail": "原表列有该航线，具体航班时间及转机时长待确认。",
        "place": "Singapore Changi Airport"
      }
    ]
  },
  {
    "date": "2027-01-17",
    "city": "济州岛",
    "title": "你好，济州岛",
    "subtitle": "抵达 · 北部海岸",
    "notes": "09:30取车，住宿三晚，酒店名称及位置待确认。",
    "activities": [
      {
        "id": "d1a0",
        "time": "清晨",
        "title": "抵达济州国际机场",
        "kind": "planned",
        "category": "航班",
        "detail": "原表为清晨抵达，具体时间待确认。",
        "place": "Jeju International Airport"
      },
      {
        "id": "d1a1",
        "time": "09:30",
        "title": "领取租赁汽车",
        "kind": "planned",
        "category": "自驾",
        "detail": "原计划租车三天，确认取车地点及冬季路况。",
        "place": "Jeju International Airport"
      },
      {
        "id": "d1a2",
        "time": "11:00",
        "title": "涯月海岸咖啡馆",
        "kind": "suggested",
        "category": "咖啡",
        "detail": "长途飞行后轻松休息，疲惫时可跳过。",
        "place": "Aewol Cafe Street, Jeju"
      },
      {
        "id": "d1a3",
        "time": "14:30",
        "title": "梨湖木筏海滩灯塔",
        "kind": "suggested",
        "category": "景点",
        "detail": "济州市附近的海岸拍照点，可选。",
        "place": "Iho Tewoo Beach, Jeju"
      },
      {
        "id": "d1a4",
        "time": "15:00",
        "title": "入住济州酒店",
        "kind": "planned",
        "category": "酒店",
        "detail": "第一晚，共三晚，酒店名称待确认。",
        "place": "Jeju City, Jeju"
      },
      {
        "id": "d1a5",
        "time": "18:00",
        "title": "东门市场及晚餐",
        "kind": "suggested",
        "category": "美食",
        "detail": "轻松享用晚餐及小吃。",
        "place": "Dongmun Traditional Market, Jeju"
      }
    ]
  },
  {
    "date": "2027-01-18",
    "city": "济州岛",
    "title": "火山与东海岸",
    "subtitle": "自驾 · 世界遗产",
    "notes": "预留驾驶时间，城山登顶视天气而定，注意结冰路面。",
    "activities": [
      {
        "id": "d2a0",
        "time": "09:00",
        "title": "自驾前往城山",
        "kind": "suggested",
        "category": "自驾",
        "detail": "从济州市出发约一小时以上，视交通和天气而定。",
        "place": "Seongsan Ilchulbong, Seogwipo"
      },
      {
        "id": "d2a1",
        "time": "10:30",
        "title": "城山日出峰",
        "kind": "suggested",
        "category": "景点",
        "detail": "世界遗产火山地貌，冬季开放时间需确认。",
        "place": "Seongsan Ilchulbong, Jeju"
      },
      {
        "id": "d2a2",
        "time": "12:30",
        "title": "城山附近午餐",
        "kind": "suggested",
        "category": "美食",
        "detail": "享用热腾腾的韩餐，稍作休息。",
        "place": "Seongsan-eup, Seogwipo"
      },
      {
        "id": "d2a3",
        "time": "14:00",
        "title": "涉地可支",
        "kind": "suggested",
        "category": "景点",
        "detail": "欣赏海崖与海景，一月风较大。",
        "place": "Seopjikoji, Jeju"
      },
      {
        "id": "d2a4",
        "time": "16:00",
        "title": "广峙其海滩",
        "kind": "suggested",
        "category": "景点",
        "detail": "可选短暂停留，欣赏日出峰景色。",
        "place": "Gwangchigi Beach, Jeju"
      },
      {
        "id": "d2a5",
        "time": "18:00",
        "title": "返回酒店及晚餐",
        "kind": "suggested",
        "category": "休息",
        "detail": "自驾一天后轻松休息。",
        "place": "Jeju City, Jeju"
      }
    ]
  },
  {
    "date": "2027-01-19",
    "city": "济州岛",
    "title": "济州西部慢旅行",
    "subtitle": "海滩 · 茶园 · 咖啡",
    "notes": "天气不佳时可改为室内咖啡馆或博物馆。",
    "activities": [
      {
        "id": "d3a0",
        "time": "09:30",
        "title": "挟才海水浴场",
        "kind": "suggested",
        "category": "景点",
        "detail": "冬季也能欣赏碧蓝海岸。",
        "place": "Hyeopjae Beach, Jeju"
      },
      {
        "id": "d3a1",
        "time": "11:30",
        "title": "翰林附近午餐",
        "kind": "suggested",
        "category": "美食",
        "detail": "选择舒适的海边餐厅。",
        "place": "Hallim-eup, Jeju"
      },
      {
        "id": "d3a2",
        "time": "13:30",
        "title": "雪绿茶博物馆及咖啡馆",
        "kind": "suggested",
        "category": "咖啡",
        "detail": "品尝绿茶甜点，室内休息。",
        "place": "Osulloc Tea Museum, Jeju"
      },
      {
        "id": "d3a3",
        "time": "15:30",
        "title": "山茶花之丘（可选）",
        "kind": "suggested",
        "category": "景点",
        "detail": "冬季山茶花，花期及开放情况需确认。",
        "place": "Camellia Hill, Jeju"
      },
      {
        "id": "d3a4",
        "time": "18:00",
        "title": "返回酒店并整理行李",
        "kind": "suggested",
        "category": "休息",
        "detail": "准备次日上午的国内航班。",
        "place": "Jeju City, Jeju"
      }
    ]
  },
  {
    "date": "2027-01-20",
    "city": "釜山",
    "title": "从济州到釜山",
    "subtitle": "机场 · 海边夜景",
    "notes": "原计划09:30机场候机，11:30航班LJ2762，具体以机票为准。",
    "activities": [
      {
        "id": "d4a0",
        "time": "08:30",
        "title": "归还租车及前往机场",
        "kind": "suggested",
        "category": "自驾",
        "detail": "建议预留时间，确认还车流程。",
        "place": "Jeju International Airport"
      },
      {
        "id": "d4a1",
        "time": "09:30",
        "title": "机场候机",
        "kind": "planned",
        "category": "航班",
        "detail": "原表约09:30。",
        "place": "Jeju International Airport"
      },
      {
        "id": "d4a2",
        "time": "11:30",
        "title": "搭乘LJ2762飞往釜山",
        "kind": "planned",
        "category": "航班",
        "detail": "航班编号来自原表，时刻尚未独立核实。",
        "place": "Gimhae International Airport"
      },
      {
        "id": "d4a3",
        "time": "15:00",
        "title": "入住釜山酒店或寄存行李",
        "kind": "planned",
        "category": "酒店",
        "detail": "第一晚，共两晚，酒店名称待确认。",
        "place": "Busan, South Korea"
      },
      {
        "id": "d4a4",
        "time": "17:30",
        "title": "广安里海滩日落散步",
        "kind": "suggested",
        "category": "景点",
        "detail": "海边咖啡馆及广安大桥景色。",
        "place": "Gwangalli Beach, Busan"
      },
      {
        "id": "d4a5",
        "time": "19:00",
        "title": "欣赏大桥夜景并享用晚餐",
        "kind": "suggested",
        "category": "美食",
        "detail": "选择室内海景餐厅。",
        "place": "Gwangalli Beach, Busan"
      }
    ]
  },
  {
    "date": "2027-01-21",
    "city": "釜山",
    "title": "釜山海岸线",
    "subtitle": "海边寺庙 · 胶囊列车 · 购物",
    "notes": "胶囊列车受天气影响，建议提前预约。",
    "activities": [
      {
        "id": "d5a0",
        "time": "09:00",
        "title": "海东龙宫寺",
        "kind": "suggested",
        "category": "景点",
        "detail": "海边寺庙，预留交通时间。",
        "place": "Haedong Yonggungsa, Busan"
      },
      {
        "id": "d5a1",
        "time": "11:30",
        "title": "海云台海滩及午餐",
        "kind": "suggested",
        "category": "美食",
        "detail": "海滨步道、咖啡馆及餐厅。",
        "place": "Haeundae Beach, Busan"
      },
      {
        "id": "d5a2",
        "time": "13:30",
        "title": "海云台天空胶囊列车或海岸列车",
        "kind": "suggested",
        "category": "景点",
        "detail": "尾浦至青沙浦海岸路线，运营时建议预约。",
        "place": "Haeundae Blueline Park Mipo Station, Busan"
      },
      {
        "id": "d5a3",
        "time": "16:00",
        "title": "新世界百货Centum City",
        "kind": "suggested",
        "category": "购物",
        "detail": "大型百货商场，适合冬季室内活动。",
        "place": "Shinsegae Centum City, Busan"
      },
      {
        "id": "d5a4",
        "time": "19:00",
        "title": "晚餐及自由活动",
        "kind": "suggested",
        "category": "美食",
        "detail": "返回酒店附近或广安里。",
        "place": "Busan, South Korea"
      }
    ]
  },
  {
    "date": "2027-01-22",
    "city": "首尔",
    "title": "乘高铁前往首尔",
    "subtitle": "彩色村庄 · 高铁 · 夜景",
    "notes": "原计划16:00乘车，19:00入住首尔酒店，车票待确认。",
    "activities": [
      {
        "id": "d6a0",
        "time": "09:30",
        "title": "甘川文化村",
        "kind": "suggested",
        "category": "景点",
        "detail": "彩色山坡街道，注意台阶及寒风。",
        "place": "Gamcheon Culture Village, Busan"
      },
      {
        "id": "d6a1",
        "time": "12:00",
        "title": "南浦洞午餐及购物",
        "kind": "suggested",
        "category": "美食",
        "detail": "方便之后前往釜山站。",
        "place": "Nampo-dong, Busan"
      },
      {
        "id": "d6a2",
        "time": "14:30",
        "title": "前往釜山站",
        "kind": "suggested",
        "category": "高铁",
        "detail": "预留充足候车时间。",
        "place": "Busan Station, Busan"
      },
      {
        "id": "d6a3",
        "time": "16:00",
        "title": "搭乘KTX前往首尔",
        "kind": "planned",
        "category": "高铁",
        "detail": "原表约16:00，查询韩国铁路官方订票。",
        "place": "Seoul Station, Seoul"
      },
      {
        "id": "d6a4",
        "time": "19:00",
        "title": "入住首尔酒店",
        "kind": "planned",
        "category": "酒店",
        "detail": "第一晚，共三晚。",
        "place": "Seoul, South Korea"
      },
      {
        "id": "d6a5",
        "time": "20:00",
        "title": "酒店附近晚餐",
        "kind": "suggested",
        "category": "美食",
        "detail": "交通日不安排大型景点。",
        "place": "Seoul, South Korea"
      }
    ]
  },
  {
    "date": "2027-01-23",
    "city": "首尔",
    "title": "古今交融的首尔",
    "subtitle": "宫殿 · 韩屋 · 夜间购物",
    "notes": "北村部分住宅区有参观时间限制，请遵守现场指示。",
    "activities": [
      {
        "id": "d7a0",
        "time": "09:30",
        "title": "景福宫",
        "kind": "suggested",
        "category": "景点",
        "detail": "经典王宫，周六避开通常的周二休馆。",
        "place": "Gyeongbokgung Palace, Seoul"
      },
      {
        "id": "d7a1",
        "time": "11:30",
        "title": "北村韩屋村",
        "kind": "suggested",
        "category": "景点",
        "detail": "尊重居民及现场参观时间限制。",
        "place": "Bukchon Hanok Village, Seoul"
      },
      {
        "id": "d7a2",
        "time": "13:00",
        "title": "仁寺洞午餐及画廊",
        "kind": "suggested",
        "category": "美食",
        "detail": "商店、茶馆、纪念品及室内餐厅。",
        "place": "Insadong, Seoul"
      },
      {
        "id": "d7a3",
        "time": "15:00",
        "title": "益善洞咖啡馆",
        "kind": "suggested",
        "category": "咖啡",
        "detail": "特色小巷及温暖的室内休息空间。",
        "place": "Ikseon-dong, Seoul"
      },
      {
        "id": "d7a4",
        "time": "18:30",
        "title": "明洞晚餐及购物",
        "kind": "suggested",
        "category": "购物",
        "detail": "百货、美妆及餐厅。",
        "place": "Myeongdong, Seoul"
      }
    ]
  },
  {
    "date": "2027-01-24",
    "city": "首尔",
    "title": "现代首尔",
    "subtitle": "创意咖啡馆 · 商场",
    "notes": "冬季适合室内活动，按喜好灵活调整。",
    "activities": [
      {
        "id": "d8a0",
        "time": "10:00",
        "title": "圣水洞咖啡及设计商店",
        "kind": "suggested",
        "category": "咖啡",
        "detail": "独立咖啡馆和创意零售。",
        "place": "Seongsu-dong, Seoul"
      },
      {
        "id": "d8a1",
        "time": "13:00",
        "title": "COEX商场及星空图书馆",
        "kind": "suggested",
        "category": "购物",
        "detail": "适合寒冷天气的室内购物及拍照。",
        "place": "Starfield COEX Mall, Seoul"
      },
      {
        "id": "d8a2",
        "time": "16:30",
        "title": "奉恩寺（可选）",
        "kind": "suggested",
        "category": "景点",
        "detail": "紧邻COEX，视天气安排。",
        "place": "Bongeunsa Temple, Seoul"
      },
      {
        "id": "d8a3",
        "time": "19:00",
        "title": "江南晚餐",
        "kind": "suggested",
        "category": "美食",
        "detail": "舒适餐厅及轻松夜晚。",
        "place": "Gangnam, Seoul"
      }
    ]
  },
  {
    "date": "2027-01-25",
    "city": "首尔",
    "title": "韩国最后一天",
    "subtitle": "购物 · 机场",
    "notes": "原表为25日晚候机及返程，机场及航班时间待确认。",
    "activities": [
      {
        "id": "d9a0",
        "time": "10:00",
        "title": "酒店退房及寄存行李",
        "kind": "suggested",
        "category": "酒店",
        "detail": "确认退房及寄存安排。",
        "place": "Seoul, South Korea"
      },
      {
        "id": "d9a1",
        "time": "11:00",
        "title": "汝矣岛现代百货首尔店",
        "kind": "suggested",
        "category": "购物",
        "detail": "大型现代商场，适合轻松度过最后一天。",
        "place": "The Hyundai Seoul, Yeouido"
      },
      {
        "id": "d9a2",
        "time": "14:00",
        "title": "午餐及最后购物",
        "kind": "suggested",
        "category": "美食",
        "detail": "灵活安排，预留取行李时间。",
        "place": "Seoul, South Korea"
      },
      {
        "id": "d9a3",
        "time": "18:30",
        "title": "前往机场",
        "kind": "suggested",
        "category": "交通",
        "detail": "机场及交通时间未确认，以机票为准。",
        "place": "Incheon International Airport"
      },
      {
        "id": "d9a4",
        "time": "19:30",
        "title": "机场候机",
        "kind": "planned",
        "category": "航班",
        "detail": "原表约19:30。",
        "place": "Incheon International Airport"
      },
      {
        "id": "d9a5",
        "time": "深夜",
        "title": "首尔经新加坡返回槟城",
        "kind": "planned",
        "category": "航班",
        "detail": "原表为深夜返程，具体日期及时间以机票为准。",
        "place": "Incheon International Airport"
      }
    ]
  },
  {
    "date": "2027-01-26",
    "city": "交通",
    "title": "踏上归途",
    "subtitle": "抵达 · 返程缓冲",
    "notes": "原表截至25日，26日为推测的返程缓冲日，并非已确认抵达日期。",
    "activities": [
      {
        "id": "d10a0",
        "time": "待确认",
        "title": "转机及抵达家中",
        "kind": "suggested",
        "category": "航班",
        "detail": "确认新加坡至槟城的转机及抵达时间。",
        "place": "Penang International Airport"
      }
    ]
  }
];
