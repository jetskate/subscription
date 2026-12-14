var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// index.js
var MS_PER_HOUR = 1e3 * 60 * 60;
var MS_PER_DAY = MS_PER_HOUR * 24;
function getCurrentTimeInTimezone(timezone = "UTC") {
  try {
    return /* @__PURE__ */ new Date();
  } catch (error) {
    console.error(`\u65F6\u533A\u8F6C\u6362\u9519\u8BEF: ${error.message}`);
    return /* @__PURE__ */ new Date();
  }
}
__name(getCurrentTimeInTimezone, "getCurrentTimeInTimezone");
function getTimezoneDateParts(date, timezone = "UTC") {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    const parts = formatter.formatToParts(date);
    const pick = /* @__PURE__ */ __name((type) => {
      const part = parts.find((item) => item.type === type);
      return part ? Number(part.value) : 0;
    }, "pick");
    return {
      year: pick("year"),
      month: pick("month"),
      day: pick("day"),
      hour: pick("hour"),
      minute: pick("minute"),
      second: pick("second")
    };
  } catch (error) {
    console.error(`\u89E3\u6790\u65F6\u533A(${timezone})\u5931\u8D25: ${error.message}`);
    return {
      year: date.getUTCFullYear(),
      month: date.getUTCMonth() + 1,
      day: date.getUTCDate(),
      hour: date.getUTCHours(),
      minute: date.getUTCMinutes(),
      second: date.getUTCSeconds()
    };
  }
}
__name(getTimezoneDateParts, "getTimezoneDateParts");
function getTimezoneMidnightTimestamp(date, timezone = "UTC") {
  const { year, month, day } = getTimezoneDateParts(date, timezone);
  return Date.UTC(year, month - 1, day, 0, 0, 0);
}
__name(getTimezoneMidnightTimestamp, "getTimezoneMidnightTimestamp");
function formatTimeInTimezone(time, timezone = "UTC", format = "full") {
  try {
    const date = new Date(time);
    if (format === "date") {
      return date.toLocaleDateString("zh-CN", {
        timeZone: timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      });
    } else if (format === "datetime") {
      return date.toLocaleString("zh-CN", {
        timeZone: timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    } else {
      return date.toLocaleString("zh-CN", {
        timeZone: timezone
      });
    }
  } catch (error) {
    console.error(`\u65F6\u95F4\u683C\u5F0F\u5316\u9519\u8BEF: ${error.message}`);
    return new Date(time).toISOString();
  }
}
__name(formatTimeInTimezone, "formatTimeInTimezone");
function getTimezoneOffset(timezone = "UTC") {
  try {
    const now = /* @__PURE__ */ new Date();
    const { year, month, day, hour, minute, second } = getTimezoneDateParts(now, timezone);
    const zonedTimestamp = Date.UTC(year, month - 1, day, hour, minute, second);
    return Math.round((zonedTimestamp - now.getTime()) / MS_PER_HOUR);
  } catch (error) {
    console.error(`\u83B7\u53D6\u65F6\u533A\u504F\u79FB\u91CF\u9519\u8BEF: ${error.message}`);
    return 0;
  }
}
__name(getTimezoneOffset, "getTimezoneOffset");
function formatTimezoneDisplay(timezone = "UTC") {
  try {
    const offset = getTimezoneOffset(timezone);
    const offsetStr = offset >= 0 ? `+${offset}` : `${offset}`;
    const timezoneNames = {
      "UTC": "\u4E16\u754C\u6807\u51C6\u65F6\u95F4",
      "Asia/Shanghai": "\u4E2D\u56FD\u6807\u51C6\u65F6\u95F4",
      "Asia/Hong_Kong": "\u9999\u6E2F\u65F6\u95F4",
      "Asia/Taipei": "\u53F0\u5317\u65F6\u95F4",
      "Asia/Singapore": "\u65B0\u52A0\u5761\u65F6\u95F4",
      "Asia/Tokyo": "\u65E5\u672C\u65F6\u95F4",
      "Asia/Seoul": "\u97E9\u56FD\u65F6\u95F4",
      "America/New_York": "\u7F8E\u56FD\u4E1C\u90E8\u65F6\u95F4",
      "America/Los_Angeles": "\u7F8E\u56FD\u592A\u5E73\u6D0B\u65F6\u95F4",
      "America/Chicago": "\u7F8E\u56FD\u4E2D\u90E8\u65F6\u95F4",
      "America/Denver": "\u7F8E\u56FD\u5C71\u5730\u65F6\u95F4",
      "Europe/London": "\u82F1\u56FD\u65F6\u95F4",
      "Europe/Paris": "\u5DF4\u9ECE\u65F6\u95F4",
      "Europe/Berlin": "\u67CF\u6797\u65F6\u95F4",
      "Europe/Moscow": "\u83AB\u65AF\u79D1\u65F6\u95F4",
      "Australia/Sydney": "\u6089\u5C3C\u65F6\u95F4",
      "Australia/Melbourne": "\u58A8\u5C14\u672C\u65F6\u95F4",
      "Pacific/Auckland": "\u5965\u514B\u5170\u65F6\u95F4"
    };
    const timezoneName = timezoneNames[timezone] || timezone;
    return `${timezoneName} (UTC${offsetStr})`;
  } catch (error) {
    console.error("\u683C\u5F0F\u5316\u65F6\u533A\u663E\u793A\u5931\u8D25:", error);
    return timezone;
  }
}
__name(formatTimezoneDisplay, "formatTimezoneDisplay");
function formatBeijingTime(date = /* @__PURE__ */ new Date(), format = "full") {
  return formatTimeInTimezone(date, "Asia/Shanghai", format);
}
__name(formatBeijingTime, "formatBeijingTime");
var lunarCalendar = {
  // 农历数据 (1900-2100年)
  lunarInfo: [
    19416,
    19168,
    42352,
    21717,
    53856,
    55632,
    91476,
    22176,
    39632,
    21970,
    // 1900-1909
    19168,
    42422,
    42192,
    53840,
    119381,
    46400,
    54944,
    44450,
    38320,
    84343,
    // 1910-1919
    18800,
    42160,
    46261,
    27216,
    27968,
    109396,
    11104,
    38256,
    21234,
    18800,
    // 1920-1929
    25958,
    54432,
    59984,
    28309,
    23248,
    11104,
    100067,
    37600,
    116951,
    51536,
    // 1930-1939
    54432,
    120998,
    46416,
    22176,
    107956,
    9680,
    37584,
    53938,
    43344,
    46423,
    // 1940-1949
    27808,
    46416,
    86869,
    19872,
    42416,
    83315,
    21168,
    43432,
    59728,
    27296,
    // 1950-1959
    44710,
    43856,
    19296,
    43748,
    42352,
    21088,
    62051,
    55632,
    23383,
    22176,
    // 1960-1969
    38608,
    19925,
    19152,
    42192,
    54484,
    53840,
    54616,
    46400,
    46752,
    103846,
    // 1970-1979
    38320,
    18864,
    43380,
    42160,
    45690,
    27216,
    27968,
    44870,
    43872,
    38256,
    // 1980-1989
    19189,
    18800,
    25776,
    29859,
    59984,
    27480,
    21952,
    43872,
    38613,
    37600,
    // 1990-1999
    51552,
    55636,
    54432,
    55888,
    30034,
    22176,
    43959,
    9680,
    37584,
    51893,
    // 2000-2009
    43344,
    46240,
    47780,
    44368,
    21977,
    19360,
    42416,
    86390,
    21168,
    43312,
    // 2010-2019
    31060,
    27296,
    44368,
    23378,
    19296,
    42726,
    42208,
    53856,
    60005,
    54576,
    // 2020-2029
    23200,
    30371,
    38608,
    19195,
    19152,
    42192,
    118966,
    53840,
    54560,
    56645,
    // 2030-2039
    46496,
    22224,
    21938,
    18864,
    42359,
    42160,
    43600,
    111189,
    27936,
    44448,
    // 2040-2049
    84835,
    37744,
    84536,
    18800,
    25776,
    92326,
    59984,
    108920,
    92832,
    42688,
    // 2050-2059 (修正2057: 0x1a978)
    43616,
    93539,
    53856,
    55632,
    54612,
    54432,
    55888,
    30034,
    22176,
    43959,
    // 2060-2069
    9680,
    37584,
    51893,
    43344,
    46240,
    47780,
    44368,
    21977,
    19360,
    42416,
    // 2070-2079
    86390,
    21168,
    43312,
    31060,
    27296,
    44368,
    23378,
    19296,
    42726,
    42208,
    // 2080-2089
    53856,
    60005,
    54576,
    23200,
    30371,
    38608,
    19195,
    107707,
    42192,
    53424,
    // 2090-2099 (修正2099: 0x0d0b0)
    53840
    // 2100
  ],
  // 天干地支
  gan: ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"],
  zhi: ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"],
  // 农历月份
  months: ["\u6B63", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E5D", "\u5341", "\u51AC", "\u814A"],
  // 农历日期
  days: [
    "\u521D\u4E00",
    "\u521D\u4E8C",
    "\u521D\u4E09",
    "\u521D\u56DB",
    "\u521D\u4E94",
    "\u521D\u516D",
    "\u521D\u4E03",
    "\u521D\u516B",
    "\u521D\u4E5D",
    "\u521D\u5341",
    "\u5341\u4E00",
    "\u5341\u4E8C",
    "\u5341\u4E09",
    "\u5341\u56DB",
    "\u5341\u4E94",
    "\u5341\u516D",
    "\u5341\u4E03",
    "\u5341\u516B",
    "\u5341\u4E5D",
    "\u4E8C\u5341",
    "\u5EFF\u4E00",
    "\u5EFF\u4E8C",
    "\u5EFF\u4E09",
    "\u5EFF\u56DB",
    "\u5EFF\u4E94",
    "\u5EFF\u516D",
    "\u5EFF\u4E03",
    "\u5EFF\u516B",
    "\u5EFF\u4E5D",
    "\u4E09\u5341"
  ],
  // 获取农历年天数
  lunarYearDays: /* @__PURE__ */ __name(function(year) {
    let sum = 348;
    for (let i = 32768; i > 8; i >>= 1) {
      sum += this.lunarInfo[year - 1900] & i ? 1 : 0;
    }
    return sum + this.leapDays(year);
  }, "lunarYearDays"),
  // 获取闰月天数
  leapDays: /* @__PURE__ */ __name(function(year) {
    if (this.leapMonth(year)) {
      return this.lunarInfo[year - 1900] & 65536 ? 30 : 29;
    }
    return 0;
  }, "leapDays"),
  // 获取闰月月份
  leapMonth: /* @__PURE__ */ __name(function(year) {
    return this.lunarInfo[year - 1900] & 15;
  }, "leapMonth"),
  // 获取农历月天数
  monthDays: /* @__PURE__ */ __name(function(year, month) {
    return this.lunarInfo[year - 1900] & 65536 >> month ? 30 : 29;
  }, "monthDays"),
  // 公历转农历
  solar2lunar: /* @__PURE__ */ __name(function(year, month, day) {
    if (year < 1900 || year > 2100) return null;
    const baseDate = Date.UTC(1900, 0, 31);
    const objDate = Date.UTC(year, month - 1, day);
    let offset = Math.round((objDate - baseDate) / 864e5);
    let temp = 0;
    let lunarYear = 1900;
    for (lunarYear = 1900; lunarYear < 2101 && offset > 0; lunarYear++) {
      temp = this.lunarYearDays(lunarYear);
      offset -= temp;
    }
    if (offset < 0) {
      offset += temp;
      lunarYear--;
    }
    let lunarMonth = 1;
    let leap = this.leapMonth(lunarYear);
    let isLeap = false;
    for (lunarMonth = 1; lunarMonth < 13 && offset > 0; lunarMonth++) {
      if (leap > 0 && lunarMonth === leap + 1 && !isLeap) {
        --lunarMonth;
        isLeap = true;
        temp = this.leapDays(lunarYear);
      } else {
        temp = this.monthDays(lunarYear, lunarMonth);
      }
      if (isLeap && lunarMonth === leap + 1) isLeap = false;
      offset -= temp;
    }
    if (offset === 0 && leap > 0 && lunarMonth === leap + 1) {
      if (isLeap) {
        isLeap = false;
      } else {
        isLeap = true;
        --lunarMonth;
      }
    }
    if (offset < 0) {
      offset += temp;
      --lunarMonth;
    }
    const lunarDay = offset + 1;
    const ganIndex = (lunarYear - 4) % 10;
    const zhiIndex = (lunarYear - 4) % 12;
    const yearStr = this.gan[ganIndex] + this.zhi[zhiIndex] + "\u5E74";
    const monthStr = (isLeap ? "\u95F0" : "") + this.months[lunarMonth - 1] + "\u6708";
    const dayStr = this.days[lunarDay - 1];
    return {
      year: lunarYear,
      month: lunarMonth,
      day: lunarDay,
      isLeap,
      yearStr,
      monthStr,
      dayStr,
      fullStr: yearStr + monthStr + dayStr
    };
  }, "solar2lunar")
};
var lunarBiz = {
  // 农历加周期，返回新的农历日期对象
  addLunarPeriod(lunar, periodValue, periodUnit) {
    let { year, month, day, isLeap } = lunar;
    if (periodUnit === "year") {
      year += periodValue;
      const leap = lunarCalendar.leapMonth(year);
      if (isLeap && leap === month) {
        isLeap = true;
      } else {
        isLeap = false;
      }
    } else if (periodUnit === "month") {
      let totalMonths = (year - 1900) * 12 + (month - 1) + periodValue;
      year = Math.floor(totalMonths / 12) + 1900;
      month = totalMonths % 12 + 1;
      const leap = lunarCalendar.leapMonth(year);
      if (isLeap && leap === month) {
        isLeap = true;
      } else {
        isLeap = false;
      }
    } else if (periodUnit === "day") {
      const solar = lunarBiz.lunar2solar(lunar);
      const date = new Date(solar.year, solar.month - 1, solar.day + periodValue);
      return lunarCalendar.solar2lunar(date.getFullYear(), date.getMonth() + 1, date.getDate());
    }
    let maxDay = isLeap ? lunarCalendar.leapDays(year) : lunarCalendar.monthDays(year, month);
    let targetDay = Math.min(day, maxDay);
    while (targetDay > 0) {
      let solar = lunarBiz.lunar2solar({ year, month, day: targetDay, isLeap });
      if (solar) {
        return { year, month, day: targetDay, isLeap };
      }
      targetDay--;
    }
    return { year, month, day, isLeap };
  },
  // 农历转公历（遍历法，适用1900-2100年）
  lunar2solar(lunar) {
    for (let y = lunar.year - 1; y <= lunar.year + 1; y++) {
      for (let m = 1; m <= 12; m++) {
        for (let d = 1; d <= 31; d++) {
          const date = new Date(y, m - 1, d);
          if (date.getFullYear() !== y || date.getMonth() + 1 !== m || date.getDate() !== d) continue;
          const l = lunarCalendar.solar2lunar(y, m, d);
          if (l && l.year === lunar.year && l.month === lunar.month && l.day === lunar.day && l.isLeap === lunar.isLeap) {
            return { year: y, month: m, day: d };
          }
        }
      }
    }
    return null;
  },
  // 距离农历日期还有多少天
  daysToLunar(lunar) {
    const solar = lunarBiz.lunar2solar(lunar);
    const date = new Date(solar.year, solar.month - 1, solar.day);
    const now = /* @__PURE__ */ new Date();
    return Math.ceil((date - now) / (1e3 * 60 * 60 * 24));
  }
};
var loginPage = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\u8BA2\u9605\u7BA1\u7406\u7CFB\u7EDF</title>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/2.2.19/tailwind.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
  <style>
    .login-container {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }
    .login-box {
      backdrop-filter: blur(8px);
      background-color: rgba(255, 255, 255, 0.9);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    }
    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      transition: all 0.3s;
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    .input-field {
      transition: all 0.3s;
      border: 1px solid #e2e8f0;
    }
    .input-field:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.25);
    }
  </style>
</head>
<body class="login-container flex items-center justify-center">
  <div class="login-box p-8 rounded-xl w-full max-w-md">
    <div class="text-center mb-8">
      <h1 class="text-2xl font-bold text-gray-800"><i class="fas fa-calendar-check mr-2"></i>\u8BA2\u9605\u7BA1\u7406\u7CFB\u7EDF</h1>
      <p class="text-gray-600 mt-2">\u767B\u5F55\u7BA1\u7406\u60A8\u7684\u8BA2\u9605\u63D0\u9192</p>
    </div>
    
    <form id="loginForm" class="space-y-6">
      <div>
        <label for="username" class="block text-sm font-medium text-gray-700 mb-1">
          <i class="fas fa-user mr-2"></i>\u7528\u6237\u540D
        </label>
        <input type="text" id="username" name="username" required
          class="input-field w-full px-4 py-3 rounded-lg text-gray-700 focus:outline-none">
      </div>
      
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
          <i class="fas fa-lock mr-2"></i>\u5BC6\u7801
        </label>
        <input type="password" id="password" name="password" required
          class="input-field w-full px-4 py-3 rounded-lg text-gray-700 focus:outline-none">
      </div>
      
      <button type="submit" 
        class="btn-primary w-full py-3 rounded-lg text-white font-medium focus:outline-none">
        <i class="fas fa-sign-in-alt mr-2"></i>\u767B\u5F55
      </button>
      
      <div id="errorMsg" class="text-red-500 text-center"></div>
    </form>
  </div>
  
  <script>
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      
      const button = e.target.querySelector('button');
      const originalContent = button.innerHTML;
      button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>\u767B\u5F55\u4E2D...';
      button.disabled = true;
      
      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        
        const result = await response.json();
        
        if (result.success) {
          window.location.href = '/admin';
        } else {
          document.getElementById('errorMsg').textContent = result.message || '\u7528\u6237\u540D\u6216\u5BC6\u7801\u9519\u8BEF';
          button.innerHTML = originalContent;
          button.disabled = false;
        }
      } catch (error) {
        document.getElementById('errorMsg').textContent = '\u53D1\u751F\u9519\u8BEF\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5';
        button.innerHTML = originalContent;
        button.disabled = false;
      }
    });
  <\/script>
</body>
</html>
`;
var adminPage = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\u8BA2\u9605\u7BA1\u7406\u7CFB\u7EDF</title>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/2.2.19/tailwind.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
  <style>
    .btn-primary { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); transition: all 0.3s; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-danger { background: linear-gradient(135deg, #f87171 0%, #dc2626 100%); transition: all 0.3s; }
    .btn-danger:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-success { background: linear-gradient(135deg, #34d399 0%, #059669 100%); transition: all 0.3s; }
    .btn-success:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-warning { background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%); transition: all 0.3s; }
    .btn-warning:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-info { background: linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%); transition: all 0.3s; }
    .btn-info:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .table-container { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
    .modal-container { backdrop-filter: blur(8px); }
    .readonly-input { background-color: #f8fafc; border-color: #e2e8f0; cursor: not-allowed; }
    .error-message { font-size: 0.875rem; margin-top: 0.25rem; display: none; }
    .error-message.show { display: block; }

    /* \u901A\u7528\u60AC\u6D6E\u63D0\u793A\u4F18\u5316 */
    .hover-container {
      position: relative;
      width: 100%;
    }
    .hover-text {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      cursor: pointer;
      transition: all 0.3s ease;
      display: block;
    }
    .hover-text:hover { color: #3b82f6; }
    .hover-tooltip {
      position: fixed;
      z-index: 9999;
      background: #1f2937;
      color: white;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.875rem;
      max-width: 320px;
      word-wrap: break-word;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      transform: translateY(-10px);
      white-space: normal;
      pointer-events: none;
      line-height: 1.4;
    }
    .hover-tooltip.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    .hover-tooltip::before {
      content: '';
      position: absolute;
      top: -6px;
      left: 20px;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-bottom: 6px solid #1f2937;
    }
    .hover-tooltip.tooltip-above::before {
      top: auto;
      bottom: -6px;
      border-bottom: none;
      border-top: 6px solid #1f2937;
    }

    /* \u5907\u6CE8\u663E\u793A\u4F18\u5316 */
    .notes-container {
      position: relative;
      max-width: 200px;
      width: 100%;
    }
    .notes-text {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      cursor: pointer;
      transition: all 0.3s ease;
      display: block;
    }
    .notes-text:hover { color: #3b82f6; }
    .notes-tooltip {
      position: fixed;
      z-index: 9999;
      background: #1f2937;
      color: white;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.875rem;
      max-width: 320px;
      word-wrap: break-word;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      transform: translateY(-10px);
      white-space: normal;
      pointer-events: none;
      line-height: 1.4;
    }
    .notes-tooltip.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    .notes-tooltip::before {
      content: '';
      position: absolute;
      top: -6px;
      left: 20px;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-bottom: 6px solid #1f2937;
    }
    .notes-tooltip.tooltip-above::before {
      top: auto;
      bottom: -6px;
      border-bottom: none;
      border-top: 6px solid #1f2937;
    }

    /* \u519C\u5386\u663E\u793A\u6837\u5F0F */
    .lunar-display {
      font-size: 0.75rem;
      color: #6366f1;
      margin-top: 2px;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .lunar-display.show {
      opacity: 1;
    }
    /* \u81EA\u5B9A\u4E49\u65E5\u671F\u9009\u62E9\u5668\u6837\u5F0F */
    .hidden {
      display: none !important;
    }
    
    .custom-date-picker {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      border-radius: 12px;
      min-width: 380px;
    }
    
    .custom-date-picker .calendar-day {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 60px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative;
      padding: 4px;
      font-size: 14px;
    }
    
    .custom-date-picker .calendar-day:hover {
      background-color: #e0e7ff;
      transform: scale(1.05);
    }
    
    .custom-date-picker .calendar-day.selected {
      background-color: #6366f1;
      color: white;
      transform: scale(1.1);
      box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
    }
    
    .custom-date-picker .calendar-day.today {
      background-color: #e0e7ff;
      color: #6366f1;
      font-weight: 600;
      border: 2px solid #6366f1;
    }
    
    .custom-date-picker .calendar-day.other-month {
      color: #d1d5db;
    }
    
    .custom-date-picker .calendar-day .lunar-text {
      font-size: 11px;
      line-height: 1.2;
      margin-top: 3px;
      opacity: 0.85;
      text-align: center;
      font-weight: 500;
    }
    
    .custom-date-picker .calendar-day.selected .lunar-text {
      color: rgba(255, 255, 255, 0.9);
    }
    
    .custom-date-picker .calendar-day.today .lunar-text {
      color: #6366f1;
    }
    
    /* \u6708\u4EFD\u548C\u5E74\u4EFD\u9009\u62E9\u5668\u6837\u5F0F */
    .month-option, .year-option {
      transition: all 0.2s ease;
      border: 1px solid transparent;
    }
    
    .month-option:hover, .year-option:hover {
      background-color: #e0e7ff !important;
      border-color: #6366f1;
      color: #6366f1;
    }
    
    .month-option.selected, .year-option.selected {
      background-color: #6366f1 !important;
      color: white;
      border-color: #6366f1;
    }
    
    .lunar-toggle {
      display: inline-flex;
      align-items: center;
      margin-bottom: 8px;
      font-size: 0.875rem;
    }
    .lunar-toggle input[type="checkbox"] {
      margin-right: 6px;
    }

    /* \u8868\u683C\u5E03\u5C40\u4F18\u5316 */
    .table-container {
      width: 100%;
      overflow: visible;
    }

    .table-container table {
      table-layout: fixed;
      width: 100%;
    }

    /* \u9632\u6B62\u8868\u683C\u5185\u5BB9\u6EA2\u51FA */
    .table-container td {
      overflow: hidden;
      word-wrap: break-word;
    }

    .truncate {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* \u54CD\u5E94\u5F0F\u4F18\u5316 */
    .responsive-table { table-layout: fixed; width: 100%; }
    .td-content-wrapper { word-wrap: break-word; white-space: normal; text-align: left; width: 100%; }
    .td-content-wrapper > * { text-align: left; } /* Align content left within the wrapper */

    @media (max-width: 767px) {
      .table-container { overflow-x: initial; } /* Override previous setting */
      .responsive-table thead { display: none; }
      .responsive-table tbody, .responsive-table tr, .responsive-table td { display: block; width: 100%; }
      .responsive-table tr { margin-bottom: 1.5rem; border: 1px solid #ddd; border-radius: 0.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); overflow: hidden; }
      .responsive-table td { display: flex; justify-content: flex-start; align-items: center; padding: 0.75rem 1rem; border-bottom: 1px solid #eee; }
      .responsive-table td:last-of-type { border-bottom: none; }
      .responsive-table td:before { content: attr(data-label); font-weight: 600; text-align: left; padding-right: 1rem; color: #374151; white-space: nowrap; }
      .action-buttons-wrapper { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: flex-end; }
      
      .notes-container, .hover-container {
        max-width: 180px; /* Adjust for new layout */
        text-align: right;
      }
      .td-content-wrapper .notes-text {
        text-align: right;
      }
     }
    @media (max-width: 767px) {
      #systemTimeDisplay {
        display: none !important;
      }
    }
    @media (min-width: 768px) {
      .table-container {
        overflow: visible;
      }
      /* .td-content-wrapper is aligned left by default */
    }

    /* Toast \u6837\u5F0F */
    .toast {
      position: fixed; top: 20px; right: 20px; padding: 12px 20px; border-radius: 8px;
      color: white; font-weight: 500; z-index: 1000; transform: translateX(400px);
      transition: all 0.3s ease-in-out; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .toast.show { transform: translateX(0); }
    .toast.success { background-color: #10b981; }
    .toast.error { background-color: #ef4444; }
    .toast.info { background-color: #3b82f6; }
    .toast.warning { background-color: #f59e0b; }
  </style>
</head>
<body class="bg-gray-100 min-h-screen">
  <div id="toast-container"></div>

  <nav class="bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <i class="fas fa-calendar-check text-indigo-600 text-2xl mr-2"></i>
          <span class="font-bold text-xl text-gray-800">\u8BA2\u9605\u7BA1\u7406\u7CFB\u7EDF</span>
          <span id="systemTimeDisplay" class="ml-4 text-base text-indigo-600 font-normal"></span>
        </div>
        <div class="flex items-center space-x-4">
          <a href="/admin/dashboard" class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-chart-line mr-1"></i>\u4EEA\u8868\u76D8
          </a>
          <a href="/admin" class="text-indigo-600 border-b-2 border-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-list mr-1"></i>\u8BA2\u9605\u5217\u8868
          </a>
          <a href="/admin/config" class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-cog mr-1"></i>\u7CFB\u7EDF\u914D\u7F6E
          </a>
          <a href="/api/logout" class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-sign-out-alt mr-1"></i>\u9000\u51FA\u767B\u5F55
          </a>
        </div>
      </div>
    </div>
  </nav>
  
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">\u8BA2\u9605\u5217\u8868</h2>
        <p class="text-sm text-gray-500 mt-1">\u4F7F\u7528\u641C\u7D22\u4E0E\u5206\u7C7B\u5FEB\u901F\u5B9A\u4F4D\u8BA2\u9605\uFF0C\u5F00\u542F\u519C\u5386\u663E\u793A\u53EF\u540C\u6B65\u67E5\u770B\u519C\u5386\u65E5\u671F</p>
      </div>
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 w-full">
        <div class="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:flex-1 lg:max-w-2xl">
          <div class="relative flex-1 min-w-[200px] lg:max-w-md">
            <input type="text" id="searchKeyword" placeholder="\u641C\u7D22\u540D\u79F0\u3001\u7C7B\u578B\u6216\u5907\u6CE8..." class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
            <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <i class="fas fa-search"></i>
            </span>
          </div>
          <div class="sm:w-44 lg:w-40">
            <select id="categoryFilter" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
              <option value="">\u5168\u90E8\u5206\u7C7B</option>
            </select>
          </div>
        </div>
        <div class="flex items-center space-x-3 lg:space-x-4">
        <label class="lunar-toggle">
          <input type="checkbox" id="listShowLunar" class="form-checkbox h-4 w-4 text-indigo-600 shrink-0">
          <span class="text-gray-700">\u663E\u793A\u519C\u5386</span>
        </label>
        <button id="addSubscriptionBtn" class="btn-primary text-white px-4 py-2 rounded-md text-sm font-medium flex items-center shrink-0">
          <i class="fas fa-plus mr-2"></i>\u6DFB\u52A0\u65B0\u8BA2\u9605
        </button>
      </div>
      </div>
    </div>
    
    <div class="table-container bg-white rounded-lg overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full divide-y divide-gray-200 responsive-table">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 23%;">
                \u540D\u79F0
              </th>
              <th scope="col" class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 13%;">
                \u7C7B\u578B
              </th>
              <th scope="col" class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 18%;">
                \u5230\u671F\u65F6\u95F4 <i class="fas fa-sort-up ml-1 text-indigo-500" title="\u6309\u5230\u671F\u65F6\u95F4\u5347\u5E8F\u6392\u5217"></i>
              </th>
              <th scope="col" class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 10%;">
                \u91D1\u989D
              </th>
              <th scope="col" class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 13%;">
                \u63D0\u9192\u8BBE\u7F6E
              </th>
              <th scope="col" class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 10%;">
                \u72B6\u6001
              </th>
              <th scope="col" class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 13%;">
                \u64CD\u4F5C
              </th>
            </tr>
          </thead>
        <tbody id="subscriptionsBody" class="bg-white divide-y divide-gray-200">
        </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- \u6DFB\u52A0/\u7F16\u8F91\u8BA2\u9605\u7684\u6A21\u6001\u6846 -->
  <div id="subscriptionModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 modal-container hidden flex items-center justify-center z-50">
    <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
      <div class="bg-gray-50 px-6 py-4 border-b border-gray-200 rounded-t-lg">
        <div class="flex items-center justify-between">
          <h3 id="modalTitle" class="text-lg font-medium text-gray-900">\u6DFB\u52A0\u65B0\u8BA2\u9605</h3>
          <button id="closeModal" class="text-gray-400 hover:text-gray-600">
            <i class="fas fa-times text-xl"></i>
          </button>
        </div>
      </div>
      
      <form id="subscriptionForm" class="p-6 space-y-6">
        <input type="hidden" id="subscriptionId">
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-1">\u8BA2\u9605\u540D\u79F0 *</label>
            <input type="text" id="name" required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
            <div class="error-message text-red-500" data-for="reminderValue"></div>
          </div>
          
          <div>
            <label for="customType" class="block text-sm font-medium text-gray-700 mb-1">\u8BA2\u9605\u7C7B\u578B</label>
            <input type="text" id="customType" list="customTypeList" placeholder="\u9009\u62E9\u6216\u8F93\u5165\u81EA\u5B9A\u4E49\u7C7B\u578B"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
            <datalist id="customTypeList">
              <option value="\u6D41\u5A92\u4F53">
              <option value="\u89C6\u9891\u5E73\u53F0">
              <option value="\u97F3\u4E50\u5E73\u53F0">
              <option value="\u4E91\u670D\u52A1">
              <option value="\u8F6F\u4EF6\u8BA2\u9605">
              <option value="\u57DF\u540D">
              <option value="\u670D\u52A1\u5668">
              <option value="\u4F1A\u5458\u670D\u52A1">
              <option value="\u5B66\u4E60\u5E73\u53F0">
              <option value="\u5065\u8EAB/\u8FD0\u52A8">
              <option value="\u6E38\u620F">
              <option value="\u65B0\u95FB/\u6742\u5FD7">
              <option value="\u751F\u65E5">
              <option value="\u7EAA\u5FF5\u65E5">
              <option value="\u5176\u4ED6">
            </datalist>
            <div class="error-message text-red-500"></div>
          </div>

          <div>
            <label for="category" class="block text-sm font-medium text-gray-700 mb-1">\u5206\u7C7B\u6807\u7B7E</label>
            <input type="text" id="category" list="categoryList" placeholder="\u9009\u62E9\u6216\u8F93\u5165\u81EA\u5B9A\u4E49\u6807\u7B7E"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
            <datalist id="categoryList">
              <option value="\u4E2A\u4EBA">
              <option value="\u5BB6\u5EAD">
              <option value="\u5DE5\u4F5C">
              <option value="\u516C\u53F8">
              <option value="\u5A31\u4E50">
              <option value="\u5B66\u4E60">
              <option value="\u5F00\u53D1">
              <option value="\u751F\u4EA7\u529B">
              <option value="\u793E\u4EA4">
              <option value="\u5065\u5EB7">
              <option value="\u8D22\u52A1">
            </datalist>
            <p class="mt-1 text-xs text-gray-500">\u53EF\u8F93\u5165\u591A\u4E2A\u6807\u7B7E\u5E76\u4F7F\u7528"/"\u5206\u9694\uFF0C\u4FBF\u4E8E\u7B5B\u9009\u548C\u7EDF\u8BA1</p>
            <div class="error-message text-red-500"></div>
          </div>
        </div>

        <!-- \u91D1\u989D -->
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            \u8D39\u7528\u8BBE\u7F6E
            <span class="text-gray-400 text-xs ml-1">\u53EF\u9009</span>
          </label>
          <div class="flex space-x-2">
            <div class="w-1/3">
              <select id="currency" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
                <option value="CNY" selected>CNY (\xA5)</option>
                <option value="USD">USD ($)</option>
                <option value="HKD">HKD (HK$)</option>
                <option value="TWD">TWD (NT$)</option>
                <option value="JPY">JPY (\xA5)</option>
                <option value="EUR">EUR (\u20AC)</option>
                <option value="GBP">GBP (\xA3)</option>
                <option value="KRW">KRW (\u20A9)</option>
              </select>
            </div>
            <div class="relative w-2/3">
              <input
                type="number"
                id="amount"
                step="0.01"
                min="0"
                placeholder="\u4F8B\u5982: 15.00"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
          <p class="mt-1 text-xs text-gray-500">\u7528\u4E8E\u7EDF\u8BA1\u652F\u51FA\u548C\u751F\u6210\u4EEA\u8868\u76D8</p>
        </div>

        <div class="mb-4 flex items-center space-x-6">
          <label class="lunar-toggle">
            <input type="checkbox" id="showLunar" class="form-checkbox h-4 w-4 text-indigo-600">
            <span class="text-gray-700">\u663E\u793A\u519C\u5386\u65E5\u671F</span>
          </label>
          <label class="lunar-toggle">
            <input type="checkbox" id="useLunar" class="form-checkbox h-4 w-4 text-indigo-600">
            <span class="text-gray-700">\u5468\u671F\u6309\u519C\u5386</span>
          </label>
        </div>

                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="md:col-span-2">
            <label for="startDate" class="block text-sm font-medium text-gray-700 mb-1">\u5F00\u59CB\u65E5\u671F</label>
            <div class="relative">
              <input type="text" id="startDate"
                class="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="YYYY-MM-DD \u6216\u70B9\u51FB\u53F3\u4FA7\u56FE\u6807\u9009\u62E9">
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <i class="fas fa-calendar text-gray-400"></i>
              </div>
                              <div id="startDatePicker" class="custom-date-picker hidden absolute top-full left-0 z-50 bg-white border border-gray-300 rounded-md shadow-lg p-6 min-w-[380px]">
                  <div class="flex justify-between items-center mb-4">
                    <button type="button" id="startDatePrevMonth" class="text-gray-600 hover:text-gray-800">
                      <i class="fas fa-chevron-left"></i>
                    </button>
                    <div class="flex items-center space-x-2">
                      <span id="startDateMonth" class="font-medium text-gray-900 cursor-pointer hover:text-indigo-600">1\u6708</span>
                      <span class="text-gray-400">|</span>
                      <span id="startDateYear" class="font-medium text-gray-900 cursor-pointer hover:text-indigo-600">2024</span>
                    </div>
                    <button type="button" id="startDateNextMonth" class="text-gray-600 hover:text-gray-800">
                      <i class="fas fa-chevron-right"></i>
                    </button>
                  </div>
                  
                  <!-- \u6708\u4EFD\u9009\u62E9\u5668 -->
                  <div id="startDateMonthPicker" class="hidden mb-4">
                    <div class="flex justify-between items-center mb-3">
                      <span class="font-medium text-gray-900">\u9009\u62E9\u6708\u4EFD</span>
                      <button type="button" id="startDateBackToCalendar" class="text-gray-600 hover:text-gray-800">
                        <i class="fas fa-times"></i>
                      </button>
                    </div>
                    <div class="grid grid-cols-3 gap-2">
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="0">1\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="1">2\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="2">3\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="3">4\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="4">5\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="5">6\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="6">7\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="7">8\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="8">9\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="9">10\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="10">11\u6708</button>
                      <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="11">12\u6708</button>
                    </div>
                  </div>
                  
                  <!-- \u5E74\u4EFD\u9009\u62E9\u5668 -->
                  <div id="startDateYearPicker" class="hidden mb-4">
                    <div class="flex justify-between items-center mb-3">
                      <span class="font-medium text-gray-900">\u9009\u62E9\u5E74\u4EFD</span>
                      <button type="button" id="startDateBackToCalendarFromYear" class="text-gray-600 hover:text-gray-800">
                        <i class="fas fa-times"></i>
                      </button>
                    </div>
                    <div class="flex justify-between items-center mb-3">
                      <button type="button"  id="startDatePrevYearDecade" class="text-gray-600 hover:text-gray-800">
                        <i class="fas fa-chevron-left"></i>
                      </button>
                      <span id="startDateYearRange" class="font-medium text-gray-900">2020-2029</span>
                      <button type="button"  id="startDateNextYearDecade" class="text-gray-600 hover:text-gray-800">
                        <i class="fas fa-chevron-right"></i>
                      </button>
                    </div>
                    <div id="startDateYearGrid" class="grid grid-cols-3 gap-2">
                      <!-- \u5E74\u4EFD\u6309\u94AE\u5C06\u901A\u8FC7JavaScript\u52A8\u6001\u751F\u6210 -->
                    </div>
                  </div>
                  
                  <div class="grid grid-cols-7 gap-2 mb-3">
                    <div class="text-center text-sm font-semibold text-gray-600 py-2">\u65E5</div>
                    <div class="text-center text-sm font-semibold text-gray-600 py-2">\u4E00</div>
                    <div class="text-center text-sm font-semibold text-gray-600 py-2">\u4E8C</div>
                    <div class="text-center text-sm font-semibold text-gray-600 py-2">\u4E09</div>
                    <div class="text-center text-sm font-semibold text-gray-600 py-2">\u56DB</div>
                    <div class="text-center text-sm font-semibold text-gray-600 py-2">\u4E94</div>
                    <div class="text-center text-sm font-semibold text-gray-600 py-2">\u516D</div>
                  </div>
                  <div id="startDateCalendar" class="grid grid-cols-7 gap-2"></div>
                  
                  <!-- \u56DE\u5230\u4ECA\u5929\u6309\u94AE -->
                  <div class="mt-4 pt-3 border-t border-gray-200">
                    <button type="button" id="startDateGoToToday" class="w-full px-3 py-2 text-sm text-indigo-600 hover:bg-indigo-50 rounded-md">
                      <i class="fas fa-calendar-day mr-2"></i>\u56DE\u5230\u4ECA\u5929
                    </button>
                  </div>
                </div>
            </div>
            <div id="startDateLunar" class="lunar-display"></div>
            <div class="error-message text-red-500"></div>
          </div>
          
          <div>
            <label for="periodValue" class="block text-sm font-medium text-gray-700 mb-1">\u5468\u671F\u6570\u503C *</label>
            <input type="number" id="periodValue" min="1" value="1" required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
            <div class="error-message text-red-500"></div>
          </div>
          
          <div>
            <label for="periodUnit" class="block text-sm font-medium text-gray-700 mb-1">\u5468\u671F\u5355\u4F4D *</label>
            <select id="periodUnit" required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <option value="day">\u5929</option>
              <option value="month" selected>\u6708</option>
              <option value="year">\u5E74</option>
            </select>
            <div class="error-message text-red-500"></div>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label for="expiryDate" class="block text-sm font-medium text-gray-700 mb-1">\u5230\u671F\u65E5\u671F *</label>
            <div class="relative">
              <input type="text" id="expiryDate" required
                class="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="YYYY-MM-DD \u6216\u70B9\u51FB\u53F3\u4FA7\u56FE\u6807\u9009\u62E9">
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <i class="fas fa-calendar text-gray-400"></i>
              </div>
              <div id="expiryDatePicker" class="custom-date-picker hidden absolute top-full left-0 z-50 bg-white border border-gray-300 rounded-md shadow-lg p-6 min-w-[380px]">
                <div class="flex justify-between items-center mb-4">
                  <button type="button" id="expiryDatePrevMonth" class="text-gray-600 hover:text-gray-800">
                    <i class="fas fa-chevron-left"></i>
                  </button>
                  <div class="flex items-center space-x-2">
                    <span id="expiryDateMonth" class="font-medium text-gray-900 cursor-pointer hover:text-indigo-600">1\u6708</span>
                    <span class="text-gray-400">|</span>
                    <span id="expiryDateYear" class="font-medium text-gray-900 cursor-pointer hover:text-indigo-600">2024</span>
                  </div>
                  <button type="button" id="expiryDateNextMonth" class="text-gray-600 hover:text-gray-800">
                    <i class="fas fa-chevron-right"></i>
                  </button>
                </div>
                
                <!-- \u6708\u4EFD\u9009\u62E9\u5668 -->
                <div id="expiryDateMonthPicker" class="hidden mb-4">
                  <div class="flex justify-between items-center mb-3">
                    <span class="font-medium text-gray-900">\u9009\u62E9\u6708\u4EFD</span>
                    <button type="button" id="expiryDateBackToCalendar" class="text-gray-600 hover:text-gray-800">
                      <i class="fas fa-times"></i>
                    </button>
                  </div>
                  <div class="grid grid-cols-3 gap-2">
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="0">1\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="1">2\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="2">3\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="3">4\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="4">5\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="5">6\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="6">7\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="7">8\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="8">9\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="9">10\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="10">11\u6708</button>
                    <button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="11">12\u6708</button>
                  </div>
                </div>
                
                <!-- \u5E74\u4EFD\u9009\u62E9\u5668 -->
                <div id="expiryDateYearPicker" class="hidden mb-4">
                  <div class="flex justify-between items-center mb-3">
                    <span class="font-medium text-gray-900">\u9009\u62E9\u5E74\u4EFD</span>
                    <button type="button" id="expiryDateBackToCalendarFromYear" class="text-gray-600 hover:text-gray-800">
                      <i class="fas fa-times"></i>
                    </button>
                  </div>
                  <div class="flex justify-between items-center mb-3">
                    <button  type="button" id="expiryDatePrevYearDecade" class="text-gray-600 hover:text-gray-800">
                      <i class="fas fa-chevron-left"></i>
                    </button>
                    <span id="expiryDateYearRange" class="font-medium text-gray-900">2020-2029</span>
                    <button  type="button"  id="expiryDateNextYearDecade" class="text-gray-600 hover:text-gray-800">
                      <i class="fas fa-chevron-right"></i>
                    </button>
                  </div>
                  <div id="expiryDateYearGrid" class="grid grid-cols-3 gap-2">
                    <!-- \u5E74\u4EFD\u6309\u94AE\u5C06\u901A\u8FC7JavaScript\u52A8\u6001\u751F\u6210 -->
                  </div>
                </div>
                
                <div class="grid grid-cols-7 gap-2 mb-3">
                  <div class="text-center text-sm font-semibold text-gray-600 py-2">\u65E5</div>
                  <div class="text-center text-sm font-semibold text-gray-600 py-2">\u4E00</div>
                  <div class="text-center text-sm font-semibold text-gray-600 py-2">\u4E8C</div>
                  <div class="text-center text-sm font-semibold text-gray-600 py-2">\u4E09</div>
                  <div class="text-center text-sm font-semibold text-gray-600 py-2">\u56DB</div>
                  <div class="text-center text-sm font-semibold text-gray-600 py-2">\u4E94</div>
                  <div class="text-center text-sm font-semibold text-gray-600 py-2">\u516D</div>
                </div>
                <div id="expiryDateCalendar" class="grid grid-cols-7 gap-2"></div>
                
                <!-- \u56DE\u5230\u4ECA\u5929\u6309\u94AE -->
                <div class="mt-4 pt-3 border-t border-gray-200">
                  <button type="button" id="expiryDateGoToToday" class="w-full px-3 py-2 text-sm text-indigo-600 hover:bg-indigo-50 rounded-md">
                    <i class="fas fa-calendar-day mr-2"></i>\u56DE\u5230\u4ECA\u5929
                  </button>
                </div>
              </div>
            </div>
            <div id="expiryDateLunar" class="lunar-display"></div>
            <div class="error-message text-red-500"></div>
            <div class="flex justify-end mt-2">
              <button type="button" id="calculateExpiryBtn" 
                class="btn-primary text-white px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap">
                <i class="fas fa-calculator mr-2"></i>\u81EA\u52A8\u8BA1\u7B97\u5230\u671F\u65E5\u671F
              </button>
            </div>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label for="reminderValue" class="block text-sm font-medium text-gray-700 mb-1">\u63D0\u9192\u63D0\u524D\u91CF</label>
            <div class="flex space-x-3">
              <input type="number" id="reminderValue" min="0" value="7"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <select id="reminderUnit"
                class="w-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
                <option value="day" selected>\u5929</option>
                <option value="hour">\u5C0F\u65F6</option>
              </select>
            </div>
            <p class="text-xs text-gray-500 mt-1">0 = \u4EC5\u5728\u5230\u671F\u65F6\u63D0\u9192\uFF1B\u9009\u62E9\u201C\u5C0F\u65F6\u201D\u9700\u8981\u5C06 Worker \u5B9A\u65F6\u4EFB\u52A1\u8C03\u6574\u4E3A\u5C0F\u65F6\u7EA7\u6267\u884C</p>
            <div class="error-message text-red-500"></div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">\u9009\u9879\u8BBE\u7F6E</label>
            <div class="space-y-2">
              <label class="inline-flex items-center">
                <input type="checkbox" id="isActive" checked 
                  class="form-checkbox h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">\u542F\u7528\u8BA2\u9605</span>
              </label>
              <label class="inline-flex items-center">
                <input type="checkbox" id="autoRenew" checked 
                  class="form-checkbox h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">\u81EA\u52A8\u7EED\u8BA2</span>
              </label>
            </div>
          </div>
        </div>
        
        <div>
          <label for="notes" class="block text-sm font-medium text-gray-700 mb-1">\u5907\u6CE8</label>
          <textarea id="notes" rows="3" placeholder="\u53EF\u6DFB\u52A0\u76F8\u5173\u5907\u6CE8\u4FE1\u606F..."
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"></textarea>
          <div class="error-message text-red-500"></div>
        </div>
        
        <div class="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <button type="button" id="cancelBtn" 
            class="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
            \u53D6\u6D88
          </button>
          <button type="submit" 
            class="btn-primary text-white px-4 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-save mr-2"></i>\u4FDD\u5B58
          </button>
        </div>
      </form>
    </div>
  </div>

  <script>
    // \u517C\u5BB9\u6027\u51FD\u6570 - \u4FDD\u6301\u539F\u6709\u63A5\u53E3
    function formatBeijingTime(date = new Date(), format = 'full') {
      try {
        const timezone = 'Asia/Shanghai';
        const dateObj = new Date(date);
        
        if (format === 'date') {
          return dateObj.toLocaleDateString('zh-CN', {
            timeZone: timezone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
          });
        } else if (format === 'datetime') {
          return dateObj.toLocaleString('zh-CN', {
            timeZone: timezone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          });
        } else {
          // full format
          return dateObj.toLocaleString('zh-CN', {
            timeZone: timezone
          });
        }
      } catch (error) {
        console.error('\u65F6\u95F4\u683C\u5F0F\u5316\u9519\u8BEF: ' + error.message);
        return new Date(date).toISOString();
      }
    }

    // \u519C\u5386\u8F6C\u6362\u5DE5\u5177\u51FD\u6570 - \u524D\u7AEF\u7248\u672C
    const lunarCalendar = {
      // \u519C\u5386\u6570\u636E (1900-2100\u5E74)
      lunarInfo: [
        0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2, // 1900-1909
        0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977, // 1910-1919
        0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970, // 1920-1929
        0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950, // 1930-1939
        0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557, // 1940-1949
        0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0, // 1950-1959
        0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0, // 1960-1969
        0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6, // 1970-1979
        0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570, // 1980-1989
        0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0, // 1990-1999
        0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5, // 2000-2009
        0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930, // 2010-2019
        0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530, // 2020-2029
        0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45, // 2030-2039
        0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0, // 2040-2049
        0x14b63, 0x09370, 0x14a38, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x1a978, 0x16aa0, 0x0a6c0, // 2050-2059 (\u4FEE\u6B632057: 0x1a978)
        0x0aa60, 0x16d63, 0x0d260, 0x0d950, 0x0d554, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, // 2060-2069
        0x025d0, 0x092d0, 0x0cab5, 0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, // 2070-2079
        0x15176, 0x052b0, 0x0a930, 0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, // 2080-2089
        0x0d260, 0x0ea65, 0x0d530, 0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x1a4bb, 0x0a4d0, 0x0d0b0, // 2090-2099 (\u4FEE\u6B632099: 0x0d0b0)
        0x0d250 // 2100
      ],

      // \u5929\u5E72\u5730\u652F
      gan: ['\u7532', '\u4E59', '\u4E19', '\u4E01', '\u620A', '\u5DF1', '\u5E9A', '\u8F9B', '\u58EC', '\u7678'],
      zhi: ['\u5B50', '\u4E11', '\u5BC5', '\u536F', '\u8FB0', '\u5DF3', '\u5348', '\u672A', '\u7533', '\u9149', '\u620C', '\u4EA5'],

      // \u519C\u5386\u6708\u4EFD
      months: ['\u6B63', '\u4E8C', '\u4E09', '\u56DB', '\u4E94', '\u516D', '\u4E03', '\u516B', '\u4E5D', '\u5341', '\u51AC', '\u814A'],

      // \u519C\u5386\u65E5\u671F
      days: ['\u521D\u4E00', '\u521D\u4E8C', '\u521D\u4E09', '\u521D\u56DB', '\u521D\u4E94', '\u521D\u516D', '\u521D\u4E03', '\u521D\u516B', '\u521D\u4E5D', '\u521D\u5341',
             '\u5341\u4E00', '\u5341\u4E8C', '\u5341\u4E09', '\u5341\u56DB', '\u5341\u4E94', '\u5341\u516D', '\u5341\u4E03', '\u5341\u516B', '\u5341\u4E5D', '\u4E8C\u5341',
             '\u5EFF\u4E00', '\u5EFF\u4E8C', '\u5EFF\u4E09', '\u5EFF\u56DB', '\u5EFF\u4E94', '\u5EFF\u516D', '\u5EFF\u4E03', '\u5EFF\u516B', '\u5EFF\u4E5D', '\u4E09\u5341'],

      // \u83B7\u53D6\u519C\u5386\u5E74\u5929\u6570
      lunarYearDays: function(year) {
        let sum = 348;
        for (let i = 0x8000; i > 0x8; i >>= 1) {
          sum += (this.lunarInfo[year - 1900] & i) ? 1 : 0;
        }
        return sum + this.leapDays(year);
      },

      // \u83B7\u53D6\u95F0\u6708\u5929\u6570
      leapDays: function(year) {
        if (this.leapMonth(year)) {
          return (this.lunarInfo[year - 1900] & 0x10000) ? 30 : 29;
        }
        return 0;
      },

      // \u83B7\u53D6\u95F0\u6708\u6708\u4EFD
      leapMonth: function(year) {
        return this.lunarInfo[year - 1900] & 0xf;
      },

      // \u83B7\u53D6\u519C\u5386\u6708\u5929\u6570
      monthDays: function(year, month) {
        return (this.lunarInfo[year - 1900] & (0x10000 >> month)) ? 30 : 29;
      },

      // \u516C\u5386\u8F6C\u519C\u5386
      solar2lunar: function(year, month, day) {
        if (year < 1900 || year > 2100) return null;

        const baseDate = Date.UTC(1900, 0, 31);
        const objDate = Date.UTC(year, month - 1, day);
        //let offset = Math.floor((objDate - baseDate) / 86400000);
        let offset = Math.round((objDate - baseDate) / 86400000);


        let temp = 0;
        let lunarYear = 1900;

        for (lunarYear = 1900; lunarYear < 2101 && offset > 0; lunarYear++) {
          temp = this.lunarYearDays(lunarYear);
          offset -= temp;
        }

        if (offset < 0) {
          offset += temp;
          lunarYear--;
        }

        let lunarMonth = 1;
        let leap = this.leapMonth(lunarYear);
        let isLeap = false;

        for (lunarMonth = 1; lunarMonth < 13 && offset > 0; lunarMonth++) {
          if (leap > 0 && lunarMonth === (leap + 1) && !isLeap) {
            --lunarMonth;
            isLeap = true;
            temp = this.leapDays(lunarYear);
          } else {
            temp = this.monthDays(lunarYear, lunarMonth);
          }

          if (isLeap && lunarMonth === (leap + 1)) isLeap = false;
          offset -= temp;
        }

        if (offset === 0 && leap > 0 && lunarMonth === leap + 1) {
          if (isLeap) {
            isLeap = false;
          } else {
            isLeap = true;
            --lunarMonth;
          }
        }

        if (offset < 0) {
          offset += temp;
          --lunarMonth;
        }

        const lunarDay = offset + 1;

        // \u751F\u6210\u519C\u5386\u5B57\u7B26\u4E32
        const ganIndex = (lunarYear - 4) % 10;
        const zhiIndex = (lunarYear - 4) % 12;
        const yearStr = this.gan[ganIndex] + this.zhi[zhiIndex] + '\u5E74';
        const monthStr = (isLeap ? '\u95F0' : '') + this.months[lunarMonth - 1] + '\u6708';
        const dayStr = this.days[lunarDay - 1];

        return {
          year: lunarYear,
          month: lunarMonth,
          day: lunarDay,
          isLeap: isLeap,
          yearStr: yearStr,
          monthStr: monthStr,
          dayStr: dayStr,
          fullStr: yearStr + monthStr + dayStr
        };
      }
    };
	

// \u65B0\u589E\u4FEE\u6539\uFF0C\u519C\u5386\u8F6C\u516C\u5386\uFF08\u7B80\u5316\uFF0C\u9002\u75281900-2100\u5E74\uFF09
function lunar2solar(lunar) {
  for (let y = lunar.year - 1; y <= lunar.year + 1; y++) {
    for (let m = 1; m <= 12; m++) {
      for (let d = 1; d <= 31; d++) {
        const date = new Date(y, m - 1, d);
        if (date.getFullYear() !== y || date.getMonth() + 1 !== m || date.getDate() !== d) continue;
        const l = lunarCalendar.solar2lunar(y, m, d);
        if (
          l &&
          l.year === lunar.year &&
          l.month === lunar.month &&
          l.day === lunar.day &&
          l.isLeap === lunar.isLeap
        ) {
          return { year: y, month: m, day: d };
        }
      }
    }
  }
  return null;
}

// \u65B0\u589E\u4FEE\u6539\uFF0C\u519C\u5386\u52A0\u5468\u671F\uFF0C\u524D\u671F\u7248\u672C
function addLunarPeriod(lunar, periodValue, periodUnit) {
  let { year, month, day, isLeap } = lunar;
  if (periodUnit === 'year') {
    year += periodValue;
    const leap = lunarCalendar.leapMonth(year);
    if (isLeap && leap === month) {
      isLeap = true;
    } else {
      isLeap = false;
    }
  } else if (periodUnit === 'month') {
    let totalMonths = (year - 1900) * 12 + (month - 1) + periodValue;
    year = Math.floor(totalMonths / 12) + 1900;
    month = (totalMonths % 12) + 1;
    const leap = lunarCalendar.leapMonth(year);
    if (isLeap && leap === month) {
      isLeap = true;
    } else {
      isLeap = false;
    }
  } else if (periodUnit === 'day') {
    const solar = lunar2solar(lunar);
    const date = new Date(solar.year, solar.month - 1, solar.day + periodValue);
    return lunarCalendar.solar2lunar(date.getFullYear(), date.getMonth() + 1, date.getDate());
  }
  let maxDay = isLeap
    ? lunarCalendar.leapDays(year)
    : lunarCalendar.monthDays(year, month);
  let targetDay = Math.min(day, maxDay);
  while (targetDay > 0) {
    let solar = lunar2solar({ year, month, day: targetDay, isLeap });
    if (solar) {
      return { year, month, day: targetDay, isLeap };
    }
    targetDay--;
  }
  return { year, month, day, isLeap };
}

// \u524D\u7AEF\u7248\u672C\u7684 lunarBiz \u5BF9\u8C61
const lunarBiz = {
  // \u519C\u5386\u52A0\u5468\u671F\uFF0C\u8FD4\u56DE\u65B0\u7684\u519C\u5386\u65E5\u671F\u5BF9\u8C61
  addLunarPeriod(lunar, periodValue, periodUnit) {
    return addLunarPeriod(lunar, periodValue, periodUnit);
  },
  // \u519C\u5386\u8F6C\u516C\u5386\uFF08\u904D\u5386\u6CD5\uFF0C\u9002\u75281900-2100\u5E74\uFF09
  lunar2solar(lunar) {
    return lunar2solar(lunar);
  },
  // \u8DDD\u79BB\u519C\u5386\u65E5\u671F\u8FD8\u6709\u591A\u5C11\u5929
  daysToLunar(lunar) {
    const solar = lunarBiz.lunar2solar(lunar);
    const date = new Date(solar.year, solar.month - 1, solar.day);
    const now = new Date();
    return Math.ceil((date - now) / (1000 * 60 * 60 * 24));
  }
};



    // \u519C\u5386\u663E\u793A\u76F8\u5173\u51FD\u6570
    function updateLunarDisplay(dateInputId, lunarDisplayId) {
      const dateInput = document.getElementById(dateInputId);
      const lunarDisplay = document.getElementById(lunarDisplayId);
      const showLunar = document.getElementById('showLunar');

      if (!dateInput || !lunarDisplay) {
        return;
      }

      if (!dateInput.value || !showLunar || !showLunar.checked) {
        lunarDisplay.classList.remove('show');
        return;
      }

      // \u3010\u4FEE\u590D\u3011\u76F4\u63A5\u89E3\u6790\u5B57\u7B26\u4E32 "YYYY-MM-DD"\uFF0C\u907F\u514D new Date() \u5E26\u6765\u7684\u65F6\u533A\u504F\u79FB\u5BFC\u81F4\u65E5\u671F\u5C11\u4E00\u5929
      const parts = dateInput.value.split('-');
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      const day = parseInt(parts[2], 10);
      
      const lunar = lunarCalendar.solar2lunar(year, month, day);

      if (lunar) {
        lunarDisplay.textContent = '\u519C\u5386\uFF1A' + lunar.fullStr;
        lunarDisplay.classList.add('show');
      } else {
        lunarDisplay.classList.remove('show');
      }
    }

    function toggleLunarDisplay() {
      const showLunar = document.getElementById('showLunar');
      if (!showLunar) {
        return;
      }
      
      updateLunarDisplay('startDate', 'startDateLunar');
      updateLunarDisplay('expiryDate', 'expiryDateLunar');

      // \u4FDD\u5B58\u7528\u6237\u504F\u597D
      localStorage.setItem('showLunar', showLunar.checked);
    }

    function loadLunarPreference() {
      const showLunar = document.getElementById('showLunar');
      if (!showLunar) {
        return;
      }
      
      const saved = localStorage.getItem('showLunar');
      if (saved !== null) {
        showLunar.checked = saved === 'true';
      } else {
        showLunar.checked = true; // \u9ED8\u8BA4\u663E\u793A
      }
      toggleLunarDisplay();
    }

    function handleListLunarToggle() {
      const listShowLunar = document.getElementById('listShowLunar');
      // \u4FDD\u5B58\u7528\u6237\u504F\u597D
      localStorage.setItem('showLunar', listShowLunar.checked);
      // \u91CD\u65B0\u52A0\u8F7D\u8BA2\u9605\u5217\u8868\u4EE5\u5E94\u7528\u519C\u5386\u663E\u793A\u8BBE\u7F6E
      renderSubscriptionTable();
    }

    function showToast(message, type = 'success', duration = 3000) {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'toast ' + type;
      
      const icon = type === 'success' ? 'check-circle' :
                   type === 'error' ? 'exclamation-circle' :
                   type === 'warning' ? 'exclamation-triangle' : 'info-circle';
      
      toast.innerHTML = '<div class="flex items-center"><i class="fas fa-' + icon + ' mr-2"></i><span>' + message + '</span></div>';
      
      container.appendChild(toast);
      setTimeout(() => toast.classList.add('show'), 100);
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
          if (container.contains(toast)) {
            container.removeChild(toast);
          }
        }, 300);
      }, duration);
    }

    function showFieldError(fieldId, message) {
      const field = document.getElementById(fieldId);
      let errorDiv = field.parentElement ? field.parentElement.querySelector('.error-message') : null;
      if (!errorDiv) {
        errorDiv = document.querySelector('.error-message[data-for="' + fieldId + '"]');
      }
      if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.add('show');
        field.classList.add('border-red-500');
      }
    }

    function clearFieldErrors() {
      document.querySelectorAll('.error-message').forEach(el => {
        el.classList.remove('show');
        el.textContent = '';
      });
      document.querySelectorAll('.border-red-500').forEach(el => {
        el.classList.remove('border-red-500');
      });
    }

    function validateForm() {
      clearFieldErrors();
      let isValid = true;

      const name = document.getElementById('name').value.trim();
      if (!name) {
        showFieldError('name', '\u8BF7\u8F93\u5165\u8BA2\u9605\u540D\u79F0');
        isValid = false;
      }

      const periodValue = document.getElementById('periodValue').value;
      if (!periodValue || periodValue < 1) {
        showFieldError('periodValue', '\u5468\u671F\u6570\u503C\u5FC5\u987B\u5927\u4E8E0');
        isValid = false;
      }

      const expiryDate = document.getElementById('expiryDate').value;
      if (!expiryDate) {
        showFieldError('expiryDate', '\u8BF7\u9009\u62E9\u5230\u671F\u65E5\u671F');
        isValid = false;
      }

      const reminderValueField = document.getElementById('reminderValue');
      const reminderValue = reminderValueField.value;
      if (reminderValue === '' || Number(reminderValue) < 0) {
        showFieldError('reminderValue', '\u63D0\u9192\u503C\u4E0D\u80FD\u4E3A\u8D1F\u6570');
        isValid = false;
      }

      return isValid;
    }

    // \u521B\u5EFA\u5E26\u60AC\u6D6E\u63D0\u793A\u7684\u6587\u672C\u5143\u7D20
    function createHoverText(text, maxLength = 30, className = 'text-sm text-gray-900') {
      if (!text || text.length <= maxLength) {
        return '<div class="' + className + '">' + text + '</div>';
      }

      const truncated = text.substring(0, maxLength) + '...';
      return '<div class="hover-container">' +
        '<div class="hover-text ' + className + '" data-full-text="' + text.replace(/"/g, '&quot;') + '">' +
          truncated +
        '</div>' +
        '<div class="hover-tooltip"></div>' +
      '</div>';
    }

    const categorySeparator = /[/,\uFF0Cs]+/;
    let subscriptionsCache = [];
    let searchDebounceTimer = null;

    function normalizeCategoryTokens(category = '') {
      return category
        .split(categorySeparator)
        .map(token => token.trim())
        .filter(token => token.length > 0);
    }

    function populateCategoryFilter(subscriptions) {
      const select = document.getElementById('categoryFilter');
      if (!select) {
        return;
      }

      const previousValue = select.value;
      const categories = new Set();

      (subscriptions || []).forEach(subscription => {
        normalizeCategoryTokens(subscription.category).forEach(token => categories.add(token));
      });

      const sorted = Array.from(categories).sort((a, b) => a.localeCompare(b, 'zh-CN'));
      select.innerHTML = '';

      const defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.textContent = '\u5168\u90E8\u5206\u7C7B';
      select.appendChild(defaultOption);

      sorted.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
      });

      if (previousValue && sorted.map(item => item.toLowerCase()).includes(previousValue.toLowerCase())) {
        select.value = previousValue;
      } else {
        select.value = '';
      }
    }

    function getReminderSettings(subscription) {
      const fallbackDays = subscription.reminderDays !== undefined ? subscription.reminderDays : 7;
      let unit = subscription.reminderUnit || '';
      let value = subscription.reminderValue;

      if (unit !== 'hour') {
        unit = 'day';
      }

      if (unit === 'hour' && (value === undefined || value === null || isNaN(value))) {
        value = subscription.reminderHours !== undefined ? subscription.reminderHours : 0;
      }

      if (value === undefined || value === null || isNaN(value)) {
        value = fallbackDays;
      }

      value = Number(value);

      return {
        unit,
        value,
        displayText: unit === 'hour' ? '\u63D0\u524D' + value + '\u5C0F\u65F6' : '\u63D0\u524D' + value + '\u5929'
      };
    }

    function attachHoverListeners() {
      function positionTooltip(element, tooltip) {
        const rect = element.getBoundingClientRect();
        const tooltipHeight = 100;
        const viewportHeight = window.innerHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        let top = rect.bottom + scrollTop + 8;
        let left = rect.left;

        if (rect.bottom + tooltipHeight > viewportHeight) {
          top = rect.top + scrollTop - tooltipHeight - 8;
          tooltip.style.transform = 'translateY(10px)';
          tooltip.classList.add('tooltip-above');
        } else {
          tooltip.style.transform = 'translateY(-10px)';
          tooltip.classList.remove('tooltip-above');
        }

        const maxLeft = window.innerWidth - 320 - 20;
        if (left > maxLeft) {
          left = maxLeft;
        }

        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
      }

      document.querySelectorAll('.notes-text').forEach(notesElement => {
        const fullNotes = notesElement.getAttribute('data-full-notes');
        const tooltip = notesElement.parentElement.querySelector('.notes-tooltip');

        if (fullNotes && tooltip) {
          notesElement.addEventListener('mouseenter', () => {
            tooltip.textContent = fullNotes;
            positionTooltip(notesElement, tooltip);
            tooltip.classList.add('show');
          });

          notesElement.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
          });

          window.addEventListener('scroll', () => {
            if (tooltip.classList.contains('show')) {
              tooltip.classList.remove('show');
            }
          }, { passive: true });
        }
      });

      document.querySelectorAll('.hover-text').forEach(hoverElement => {
        const fullText = hoverElement.getAttribute('data-full-text');
        const tooltip = hoverElement.parentElement.querySelector('.hover-tooltip');

        if (fullText && tooltip) {
          hoverElement.addEventListener('mouseenter', () => {
            tooltip.textContent = fullText;
            positionTooltip(hoverElement, tooltip);
            tooltip.classList.add('show');
          });

          hoverElement.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
          });

          window.addEventListener('scroll', () => {
            if (tooltip.classList.contains('show')) {
              tooltip.classList.remove('show');
            }
          }, { passive: true });
        }
      });
    }

    function renderSubscriptionTable() {
      const tbody = document.getElementById('subscriptionsBody');
      if (!tbody) {
        return;
      }

      const listShowLunar = document.getElementById('listShowLunar');
      const showLunar = listShowLunar ? listShowLunar.checked : false;
      const searchInput = document.getElementById('searchKeyword');
      const keyword = searchInput ? searchInput.value.trim().toLowerCase() : '';
      const categorySelect = document.getElementById('categoryFilter');
      const selectedCategory = categorySelect ? categorySelect.value.trim().toLowerCase() : '';

      let filtered = Array.isArray(subscriptionsCache) ? [...subscriptionsCache] : [];

      if (selectedCategory) {
        filtered = filtered.filter(subscription =>
          normalizeCategoryTokens(subscription.category).some(token => token.toLowerCase() === selectedCategory)
        );
      }

      if (keyword) {
        filtered = filtered.filter(subscription => {
          const haystack = [
            subscription.name,
            subscription.customType,
            subscription.notes,
            subscription.category
          ].filter(Boolean).join(' ').toLowerCase();
          return haystack.includes(keyword);
        });
      }

      if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-gray-500">\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u8BA2\u9605</td></tr>';
        return;
      }

      filtered.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
      tbody.innerHTML = '';

      const currentTime = new Date();

      filtered.forEach(subscription => {
        const row = document.createElement('tr');
        row.className = subscription.isActive === false ? 'hover:bg-gray-50 bg-gray-100' : 'hover:bg-gray-50';

        const calendarTypeHtml = subscription.useLunar
          ? '<div class="text-xs text-purple-600 mt-1">\u65E5\u5386\u7C7B\u578B\uFF1A\u519C\u5386</div>'
          : '<div class="text-xs text-gray-600 mt-1">\u65E5\u5386\u7C7B\u578B\uFF1A\u516C\u5386</div>';

        const expiryDate = new Date(subscription.expiryDate);
        const currentDtf = new Intl.DateTimeFormat('en-US', {
          timeZone: globalTimezone,
          hour12: false,
          year: 'numeric', month: '2-digit', day: '2-digit'
        });
        const currentParts = currentDtf.formatToParts(currentTime);
        const getCurrent = type => Number(currentParts.find(x => x.type === type).value);
        const currentDateInTimezone = Date.UTC(getCurrent('year'), getCurrent('month') - 1, getCurrent('day'), 0, 0, 0);

        const expiryDtf = new Intl.DateTimeFormat('en-US', {
          timeZone: globalTimezone,
          hour12: false,
          year: 'numeric', month: '2-digit', day: '2-digit'
        });
        const expiryParts = expiryDtf.formatToParts(expiryDate);
        const getExpiry = type => Number(expiryParts.find(x => x.type === type).value);
        const expiryDateInTimezone = Date.UTC(getExpiry('year'), getExpiry('month') - 1, getExpiry('day'), 0, 0, 0);

        const daysDiff = Math.round((expiryDateInTimezone - currentDateInTimezone) / (1000 * 60 * 60 * 24));
        const diffMs = expiryDate.getTime() - currentTime.getTime();
        const diffHours = diffMs / (1000 * 60 * 60);

        const reminder = getReminderSettings(subscription);
        const isSoon = reminder.unit === 'hour'
          ? diffHours >= 0 && diffHours <= reminder.value
          : daysDiff >= 0 && daysDiff <= reminder.value;

        let statusHtml = '';
        if (!subscription.isActive) {
          statusHtml = '<span class="px-2 py-1 text-xs font-medium rounded-full text-white bg-gray-500"><i class="fas fa-pause-circle mr-1"></i>\u5DF2\u505C\u7528</span>';
        } else if (daysDiff < 0) {
          statusHtml = '<span class="px-2 py-1 text-xs font-medium rounded-full text-white bg-red-500"><i class="fas fa-exclamation-circle mr-1"></i>\u5DF2\u8FC7\u671F</span>';
        } else if (isSoon) {
          statusHtml = '<span class="px-2 py-1 text-xs font-medium rounded-full text-white bg-yellow-500"><i class="fas fa-exclamation-triangle mr-1"></i>\u5373\u5C06\u5230\u671F</span>';
        } else {
          statusHtml = '<span class="px-2 py-1 text-xs font-medium rounded-full text-white bg-green-500"><i class="fas fa-check-circle mr-1"></i>\u6B63\u5E38</span>';
        }

        let periodText = '';
        if (subscription.periodValue && subscription.periodUnit) {
          const unitMap = { day: '\u5929', month: '\u6708', year: '\u5E74' };
          periodText = subscription.periodValue + ' ' + (unitMap[subscription.periodUnit] || subscription.periodUnit);
        }

        const autoRenewIcon = subscription.autoRenew !== false
          ? '<i class="fas fa-sync-alt text-blue-500 ml-1" title="\u81EA\u52A8\u7EED\u8BA2"></i>'
          : '<i class="fas fa-ban text-gray-400 ml-1" title="\u4E0D\u81EA\u52A8\u7EED\u8BA2"></i>';

        let lunarExpiryText = '';
        let startLunarText = '';
        if (showLunar) {
          // \u3010\u4FEE\u590D\u3011\u5217\u8868\u663E\u793A\u519C\u5386\u65F6\uFF0C\u76F4\u63A5\u89E3\u6790\u5B57\u7B26\u4E32\u5E74\u6708\u65E5\uFF0C\u907F\u514D new Date() \u65F6\u533A\u504F\u79FB\u5BFC\u81F4\u5C11\u4E00\u5929
          const getLunarParts = (dateStr) => {
            if (!dateStr) return null;
            // \u517C\u5BB9 ISO \u683C\u5F0F (2025-07-25T00:00:00.000Z) \u548C \u666E\u901A\u65E5\u671F\u683C\u5F0F (2025-07-25)
            const datePart = dateStr.split('T')[0]; 
            const parts = datePart.split('-');
            if (parts.length !== 3) return null;
            return {
              y: parseInt(parts[0], 10),
              m: parseInt(parts[1], 10),
              d: parseInt(parts[2], 10)
            };
          };

          const expiryParts = getLunarParts(subscription.expiryDate);
          if (expiryParts) {
             const lunarExpiry = lunarCalendar.solar2lunar(expiryParts.y, expiryParts.m, expiryParts.d);
             lunarExpiryText = lunarExpiry ? lunarExpiry.fullStr : '';
          }

          if (subscription.startDate) {
            const startParts = getLunarParts(subscription.startDate);
            if (startParts) {
               const lunarStart = lunarCalendar.solar2lunar(startParts.y, startParts.m, startParts.d);
               startLunarText = lunarStart ? lunarStart.fullStr : '';
            }
          }
        }

        let notesHtml = '';
        if (subscription.notes) {
          const notes = subscription.notes;
          if (notes.length > 50) {
            const truncatedNotes = notes.substring(0, 50) + '...';
            notesHtml = '<div class="notes-container">' +
              '<div class="notes-text text-xs text-gray-500" data-full-notes="' + notes.replace(/"/g, '&quot;') + '">' +
                truncatedNotes +
              '</div>' +
              '<div class="notes-tooltip"></div>' +
            '</div>';
          } else {
            notesHtml = '<div class="text-xs text-gray-500">' + notes + '</div>';
          }
        }

        const nameHtml = createHoverText(subscription.name, 20, 'text-sm font-medium text-gray-900');
        const typeHtml = createHoverText(subscription.customType || '\u5176\u4ED6', 15, 'text-sm text-gray-900');
        const periodHtml = periodText ? createHoverText('\u5468\u671F: ' + periodText, 20, 'text-xs text-gray-500 mt-1') : '';

        const categoryTokens = normalizeCategoryTokens(subscription.category);
        const categoryHtml = categoryTokens.length
          ? '<div class="flex flex-wrap gap-2 mt-2">' + categoryTokens.map(cat =>
              '<span class="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-xs rounded-full"><i class="fas fa-tag mr-1"></i>' + cat + '</span>'
            ).join('') + '</div>'
          : '';

        function formatDateInTimezone(date, timezone) {
          return date.toLocaleDateString('zh-CN', {
            timeZone: timezone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
          });
        }

        const expiryDateText = formatDateInTimezone(new Date(subscription.expiryDate), globalTimezone);
        const lunarHtml = lunarExpiryText ? createHoverText('\u519C\u5386: ' + lunarExpiryText, 25, 'text-xs text-blue-600 mt-1') : '';

        let daysLeftText = '';
        if (diffMs < 0) {
          const absDays = Math.abs(daysDiff);
          if (absDays >= 1) {
            daysLeftText = '\u5DF2\u8FC7\u671F' + absDays + '\u5929';
          } else {
            const absHours = Math.ceil(Math.abs(diffHours));
            daysLeftText = '\u5DF2\u8FC7\u671F' + absHours + '\u5C0F\u65F6';
          }
        } else if (daysDiff >= 1) {
          daysLeftText = '\u8FD8\u5269' + daysDiff + '\u5929';
        } else {
          const hoursLeft = Math.max(0, Math.ceil(diffHours));
          daysLeftText = hoursLeft > 0 ? '\u7EA6 ' + hoursLeft + ' \u5C0F\u65F6\u540E\u5230\u671F' : '\u5373\u5C06\u5230\u671F';
        }

        const startDateText = subscription.startDate
          ? '\u5F00\u59CB: ' + formatDateInTimezone(new Date(subscription.startDate), globalTimezone) + (startLunarText ? ' (' + startLunarText + ')' : '')
          : '';
        const startDateHtml = startDateText ? createHoverText(startDateText, 30, 'text-xs text-gray-500 mt-1') : '';

        const reminderExtra = reminder.value === 0
          ? '<div class="text-xs text-gray-500 mt-1">\u4EC5\u5230\u671F\u65F6\u63D0\u9192</div>'
          : (reminder.unit === 'hour' ? '<div class="text-xs text-gray-500 mt-1">\u5C0F\u65F6\u7EA7\u63D0\u9192</div>' : '');
        const reminderHtml = '<div><i class="fas fa-bell mr-1"></i>' + reminder.displayText + '</div>' + reminderExtra;

        const currencySymbols = {
          'CNY': '\xA5', 'USD': '$', 'HKD': 'HK$', 'TWD': 'NT$', 
          'JPY': '\xA5', 'EUR': '\u20AC', 'GBP': '\xA3', 'KRW': '\u20A9'
        };
        const currencySymbol = currencySymbols[subscription.currency] || '\xA5';

        const amountHtml = subscription.amount
          ? '<div class="flex items-center gap-1">' +
              '<span class="text-xs text-gray-500 font-bold">' + currencySymbol + '</span>' +
              '<span class="text-sm font-medium text-gray-900">' + subscription.amount.toFixed(2) + '</span>' +
            '</div>'
          : '<span class="text-xs text-gray-400">\u672A\u8BBE\u7F6E</span>';

        row.innerHTML =
          '<td data-label="\u540D\u79F0" class="px-4 py-3"><div class="td-content-wrapper">' +
            nameHtml +
            notesHtml +
          '</div></td>' +
          '<td data-label="\u7C7B\u578B" class="px-4 py-3"><div class="td-content-wrapper space-y-1">' +
            '<div class="flex items-center gap-1">' +
              '<i class="fas fa-layer-group text-gray-400"></i>' +
              typeHtml +
            '</div>' +
            (periodHtml ? '<div class="flex items-center gap-1">' + periodHtml + autoRenewIcon + '</div>' : '') +
            categoryHtml +
            calendarTypeHtml +
          '</div></td>' +
          '<td data-label="\u5230\u671F\u65F6\u95F4" class="px-4 py-3"><div class="td-content-wrapper">' +
            '<div class="text-sm text-gray-900">' + expiryDateText + '</div>' +
            lunarHtml +
            '<div class="text-xs text-gray-500 mt-1">' + daysLeftText + '</div>' +
            startDateHtml +
          '</div></td>' +
          '<td data-label="\u91D1\u989D" class="px-4 py-3"><div class="td-content-wrapper">' +
            amountHtml +
          '</div></td>' +
          '<td data-label="\u63D0\u9192\u8BBE\u7F6E" class="px-4 py-3"><div class="td-content-wrapper">' +
            reminderHtml +
          '</div></td>' +
          '<td data-label="\u72B6\u6001" class="px-4 py-3"><div class="td-content-wrapper">' + statusHtml + '</div></td>' +
          '<td data-label="\u64CD\u4F5C" class="px-4 py-3">' +
            '<div class="action-buttons-wrapper">' +
              '<button class="edit btn-primary text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '"><i class="fas fa-edit mr-1"></i>\u7F16\u8F91</button>' +
              '<button class="view-history bg-purple-500 hover:bg-purple-600 text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '" title="\u67E5\u770B\u652F\u4ED8\u5386\u53F2"><i class="fas fa-history mr-1"></i>\u5386\u53F2</button>' +
              '<button class="test-notify btn-info text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '"><i class="fas fa-paper-plane mr-1"></i>\u6D4B\u8BD5</button>' +
              '<button class="renew-now btn-success text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '" title="\u7ACB\u5373\u7EED\u8BA2\u4E00\u4E2A\u5468\u671F"><i class="fas fa-sync-alt mr-1"></i>\u7EED\u8BA2</button>' +
              '<button class="delete btn-danger text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '"><i class="fas fa-trash-alt mr-1"></i>\u5220\u9664</button>' +
              (subscription.isActive
                ? '<button class="toggle-status btn-warning text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '" data-action="deactivate"><i class="fas fa-pause-circle mr-1"></i>\u505C\u7528</button>'
                : '<button class="toggle-status btn-success text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '" data-action="activate"><i class="fas fa-play-circle mr-1"></i>\u542F\u7528</button>') +
            '</div>' +
          '</td>';

        tbody.appendChild(row);
      });

      document.querySelectorAll('.edit').forEach(button => {
        button.addEventListener('click', editSubscription);
      });

      document.querySelectorAll('.delete').forEach(button => {
        button.addEventListener('click', deleteSubscription);
      });

      document.querySelectorAll('.toggle-status').forEach(button => {
        button.addEventListener('click', toggleSubscriptionStatus);
      });

      document.querySelectorAll('.test-notify').forEach(button => {
        button.addEventListener('click', testSubscriptionNotification);
      });

      document.querySelectorAll('.renew-now').forEach(button => {
        button.addEventListener('click', renewSubscriptionNow);
      });

      document.querySelectorAll('.view-history').forEach(button => {
        button.addEventListener('click', viewPaymentHistory);
      });

      attachHoverListeners();
    }

    const searchInput = document.getElementById('searchKeyword');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => renderSubscriptionTable(), 200);
      });
    }

    const categorySelect = document.getElementById('categoryFilter');
    if (categorySelect) {
      categorySelect.addEventListener('change', () => renderSubscriptionTable());
    }

    // \u83B7\u53D6\u6240\u6709\u8BA2\u9605\u5E76\u6309\u5230\u671F\u65F6\u95F4\u6392\u5E8F
    async function loadSubscriptions(showLoading = true) {
      try {
        const listShowLunar = document.getElementById('listShowLunar');
        const saved = localStorage.getItem('showLunar');
        if (listShowLunar) {
          if (saved !== null) {
            listShowLunar.checked = saved === 'true';
          } else {
            listShowLunar.checked = true;
          }
        }

        const tbody = document.getElementById('subscriptionsBody');
        if (tbody && showLoading) {
          tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4"><i class="fas fa-spinner fa-spin mr-2"></i>\u52A0\u8F7D\u4E2D...</td></tr>';
        }

        const response = await fetch('/api/subscriptions');
        const data = await response.json();

        subscriptionsCache = Array.isArray(data) ? data : [];
        populateCategoryFilter(subscriptionsCache);
        renderSubscriptionTable();
      } catch (error) {
        console.error('\u52A0\u8F7D\u8BA2\u9605\u5931\u8D25:', error);
        const tbody = document.getElementById('subscriptionsBody');
        if (tbody) {
          tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-red-500"><i class="fas fa-exclamation-circle mr-2"></i>\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5</td></tr>';
        }
        showToast('\u52A0\u8F7D\u8BA2\u9605\u5217\u8868\u5931\u8D25', 'error');
      }
    }
    
    async function testSubscriptionNotification(e) {
        const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
        const id = button.dataset.id;
        const originalContent = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>';
        button.disabled = true;

        try {
            const response = await fetch('/api/subscriptions/' + id + '/test-notify', { method: 'POST' });
            const result = await response.json();
            if (result.success) {
                showToast(result.message || '\u6D4B\u8BD5\u901A\u77E5\u5DF2\u53D1\u9001', 'success');
            } else {
                showToast(result.message || '\u6D4B\u8BD5\u901A\u77E5\u53D1\u9001\u5931\u8D25', 'error');
            }
        } catch (error) {
            console.error('\u6D4B\u8BD5\u901A\u77E5\u5931\u8D25:', error);
            showToast('\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5\u65F6\u53D1\u751F\u9519\u8BEF', 'error');
        } finally {
            button.innerHTML = originalContent;
            button.disabled = false;
        }
    }

    async function renewSubscriptionNow(e) {
        const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
        const id = button.dataset.id;

        try {
            const response = await fetch('/api/subscriptions/' + id);
            const subscription = await response.json();
            showRenewFormModal(subscription);
        } catch (error) {
            console.error('\u83B7\u53D6\u8BA2\u9605\u4FE1\u606F\u5931\u8D25:', error);
            showToast('\u83B7\u53D6\u8BA2\u9605\u4FE1\u606F\u65F6\u53D1\u751F\u9519\u8BEF', 'error');
        }
    }

    function showRenewFormModal(subscription) {
        const today = new Date().toISOString().split('T')[0];
        const expiryDate = new Date(subscription.expiryDate);
        const formattedExpiry = expiryDate.toLocaleDateString('zh-CN');
        const defaultAmount = subscription.amount || 0;
        const periodUnit = subscription.periodUnit === 'day' ? '\u5929' :
                          subscription.periodUnit === 'month' ? '\u6708' : '\u5E74';

        // \u83B7\u53D6\u52A8\u6001\u8D27\u5E01\u7B26\u53F7
        const currencySymbols = {
          'CNY': '\xA5', 'USD': '$', 'HKD': 'HK$', 'TWD': 'NT$', 
          'JPY': '\xA5', 'EUR': '\u20AC', 'GBP': '\xA3', 'KRW': '\u20A9'
        };
        const currency = subscription.currency || 'CNY';
        const symbol = currencySymbols[currency] || '\xA5';
        const currencyLabel = "(" + currency + " " + symbol + ")";

        // \u3010\u4FEE\u590D\u3011\u4F7F\u7528\u5355\u5F15\u53F7\u548C + \u53F7\u62FC\u63A5 HTML\uFF0C\u907F\u514D\u53CD\u5F15\u53F7\u5D4C\u5957\u5BFC\u81F4\u7684\u8BED\u6CD5\u9519\u8BEF
        const modalHtml = 
            '<div id="renewFormModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" onclick="closeRenewFormModal(event)">' +
            '    <div class="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white" onclick="event.stopPropagation()">' +
            '        <div class="flex justify-between items-center pb-3 border-b">' +
            '            <h3 class="text-xl font-semibold text-gray-900">' +
            '                <i class="fas fa-sync-alt mr-2"></i>\u624B\u52A8\u7EED\u8BA2 - ' + subscription.name +
            '            </h3>' +
            '            <button onclick="closeRenewFormModal()" class="text-gray-400 hover:text-gray-500">' +
            '                <i class="fas fa-times text-2xl"></i>' +
            '            </button>' +
            '        </div>' +
            '' +
            '        <form id="renewForm" class="mt-4 space-y-4">' +
            '            <div>' +
            '                <label class="block text-sm font-medium text-gray-700 mb-1">\u652F\u4ED8\u65E5\u671F</label>' +
            '                <input type="date" id="renewPaymentDate" value="' + today + '"' +
            '                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">' +
            '            </div>' +
            '' +
            '            <div>' +
            '                <label class="block text-sm font-medium text-gray-700 mb-1">\u652F\u4ED8\u91D1\u989D ' + currencyLabel + '</label>' +
            '                <input type="number" id="renewAmount" value="' + defaultAmount + '" step="0.01" min="0"' +
            '                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">' +
            '            </div>' +
            '' +
            '            <div>' +
            '                <label class="block text-sm font-medium text-gray-700 mb-1">\u7EED\u8BA2\u5468\u671F\u6570</label>' +
            '                <div class="flex items-center space-x-2">' +
            '                    <input type="number" id="renewPeriodMultiplier" value="1" min="1" max="120"' +
            '                           class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"' +
            '                           oninput="updateNewExpiryPreview()">' +
            '                    <span class="text-gray-600">' + periodUnit + '</span>' +
            '                </div>' +
            '                <p class="mt-1 text-xs text-gray-500">\u4E00\u6B21\u6027\u7EED\u8BA2\u591A\u4E2A\u5468\u671F\uFF08\u598212\u4E2A\u6708\uFF09</p>' +
            '            </div>' +
            '' +
            '            <div class="bg-blue-50 rounded-lg p-3">' +
            '                <div class="flex justify-between text-sm mb-1">' +
            '                    <span class="text-gray-600">\u5F53\u524D\u5230\u671F:</span>' +
            '                    <span class="font-medium">' + formattedExpiry + '</span>' +
            '                </div>' +
            '                <div class="flex justify-between text-sm">' +
            '                    <span class="text-gray-600">\u65B0\u5230\u671F\u65E5:</span>' +
            '                    <span class="font-medium text-blue-600" id="newExpiryPreview">\u8BA1\u7B97\u4E2D...</span>' +
            '                </div>' +
            '            </div>' +
            '' +
            '            <div>' +
            '                <label class="block text-sm font-medium text-gray-700 mb-1">\u5907\u6CE8 (\u53EF\u9009)</label>' +
            '                <input type="text" id="renewNote" placeholder="\u4F8B\u5982\uFF1A\u5E74\u5EA6\u4F18\u60E0\u3001\u4EF7\u683C\u8C03\u6574"' +
            '                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">' +
            '            </div>' +
            '' +
            '            <div class="flex justify-end space-x-3 pt-3">' +
            '                <button type="button" onclick="closeRenewFormModal()"' +
            '                        class="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md">' +
            '                    \u53D6\u6D88' +
            '                </button>' +
            '                <button type="submit" id="confirmRenewBtn"' +
            '                        class="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md">' +
            '                    <i class="fas fa-check mr-1"></i>\u786E\u8BA4\u7EED\u8BA2' +
            '                </button>' +
            '            </div>' +
            '        </form>' +
            '    </div>' +
            '</div>';

        document.body.insertAdjacentHTML('beforeend', modalHtml);

        // \u4FDD\u5B58\u8BA2\u9605\u4FE1\u606F\u5230\u8868\u5355
        document.getElementById('renewForm').dataset.subscriptionId = subscription.id;
        document.getElementById('renewForm').dataset.subscriptionData = JSON.stringify(subscription);

        // \u521D\u59CB\u5316\u65B0\u5230\u671F\u65E5\u9884\u89C8
        updateNewExpiryPreview();

        // \u7ED1\u5B9A\u8868\u5355\u63D0\u4EA4\u4E8B\u4EF6
        document.getElementById('renewForm').addEventListener('submit', handleRenewFormSubmit);
        document.getElementById('renewPeriodMultiplier').addEventListener('input', updateNewExpiryPreview);
    }

    function updateNewExpiryPreview() {
        const form = document.getElementById('renewForm');
        if (!form) return;

        const subscription = JSON.parse(form.dataset.subscriptionData);
        const multiplier = parseInt(document.getElementById('renewPeriodMultiplier').value) || 1;

        const expiryDate = new Date(subscription.expiryDate);
        const newExpiryDate = new Date(expiryDate);

        if (subscription.useLunar) {
            // \u519C\u5386\u7EED\u8BA2\u7684\u9884\u89C8\u6BD4\u8F83\u590D\u6742\uFF0C\u7B80\u5316\u663E\u793A
            document.getElementById('newExpiryPreview').textContent = '\u519C\u5386\u8BA1\u7B97\u4E2D...';
        } else {
            const totalPeriodValue = subscription.periodValue * multiplier;
            if (subscription.periodUnit === 'day') {
                newExpiryDate.setDate(expiryDate.getDate() + totalPeriodValue);
            } else if (subscription.periodUnit === 'month') {
                newExpiryDate.setMonth(expiryDate.getMonth() + totalPeriodValue);
            } else if (subscription.periodUnit === 'year') {
                newExpiryDate.setFullYear(expiryDate.getFullYear() + totalPeriodValue);
            }
            document.getElementById('newExpiryPreview').textContent = newExpiryDate.toLocaleDateString('zh-CN');
        }
    }

    async function handleRenewFormSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const subscriptionId = form.dataset.subscriptionId;
        const confirmBtn = document.getElementById('confirmRenewBtn');

        const options = {
            paymentDate: document.getElementById('renewPaymentDate').value,
            amount: parseFloat(document.getElementById('renewAmount').value) || 0,
            periodMultiplier: parseInt(document.getElementById('renewPeriodMultiplier').value) || 1,
            note: document.getElementById('renewNote').value || '\u624B\u52A8\u7EED\u8BA2'
        };

        const originalBtnContent = confirmBtn.innerHTML;
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>\u7EED\u8BA2\u4E2D...';
        confirmBtn.disabled = true;

        try {
            const response = await fetch('/api/subscriptions/' + subscriptionId + '/renew', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(options)
            });
            const result = await response.json();

            if (result.success) {
                showToast(result.message || '\u7EED\u8BA2\u6210\u529F', 'success');
                closeRenewFormModal();
                await loadSubscriptions(false);
            } else {
                showToast(result.message || '\u7EED\u8BA2\u5931\u8D25', 'error');
                confirmBtn.innerHTML = originalBtnContent;
                confirmBtn.disabled = false;
            }
        } catch (error) {
            console.error('\u7EED\u8BA2\u5931\u8D25:', error);
            showToast('\u7EED\u8BA2\u65F6\u53D1\u751F\u9519\u8BEF', 'error');
            confirmBtn.innerHTML = originalBtnContent;
            confirmBtn.disabled = false;
        }
    }

    window.closeRenewFormModal = function(event) {
        if (event && event.target.id !== 'renewFormModal') {
            return;
        }
        const modal = document.getElementById('renewFormModal');
        if (modal) {
            modal.remove();
        }
    };

    async function viewPaymentHistory(e) {
        const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
        const id = button.dataset.id;

        try {
            const response = await fetch('/api/subscriptions/' + id + '/payments');
            const result = await response.json();

            if (!result.success) {
                showToast(result.message || '\u83B7\u53D6\u652F\u4ED8\u5386\u53F2\u5931\u8D25', 'error');
                return;
            }

            const payments = result.payments || [];
            const subscriptionResponse = await fetch('/api/subscriptions/' + id);
            const subscriptionData = await subscriptionResponse.json();
            const subscription = subscriptionData;

            showPaymentHistoryModal(subscription, payments);
        } catch (error) {
            console.error('\u83B7\u53D6\u652F\u4ED8\u5386\u53F2\u5931\u8D25:', error);
            showToast('\u83B7\u53D6\u652F\u4ED8\u5386\u53F2\u65F6\u53D1\u751F\u9519\u8BEF', 'error');
        }
    }

    function showPaymentHistoryModal(subscription, payments) {
        const totalAmount = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
        const paymentCount = payments.length;

        let paymentsHtml = '';
        if (payments.length === 0) {
            paymentsHtml = '<div class="text-center text-gray-500 py-8">\u6682\u65E0\u652F\u4ED8\u8BB0\u5F55</div>';
        } else {
            paymentsHtml = payments.reverse().map(payment => {
                const typeLabel = payment.type === 'initial' ? '\u521D\u59CB\u8BA2\u9605' :
                                payment.type === 'manual' ? '\u624B\u52A8\u7EED\u8BA2' :
                                payment.type === 'auto' ? '\u81EA\u52A8\u7EED\u8BA2' : '\u672A\u77E5';
                const typeClass = payment.type === 'initial' ? 'bg-blue-100 text-blue-800' :
                                payment.type === 'manual' ? 'bg-green-100 text-green-800' :
                                payment.type === 'auto' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800';
                const date = new Date(payment.date);
                const formattedDate = date.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' });
                const formattedTime = date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });

                // \u8BA1\u8D39\u5468\u671F\u683C\u5F0F\u5316
                let periodHtml = '';
                if (payment.periodStart && payment.periodEnd) {
                    const periodStart = new Date(payment.periodStart);
                    const periodEnd = new Date(payment.periodEnd);
                    const options = { year: 'numeric', month: 'short', day: 'numeric' };
                    const startStr = periodStart.toLocaleDateString('zh-CN', options);
                    const endStr = periodEnd.toLocaleDateString('zh-CN', options);
                    periodHtml = '<div class="mt-1 ml-6 text-xs text-gray-500"><i class="fas fa-clock mr-1"></i>\u8BA1\u8D39\u5468\u671F: ' + startStr + ' - ' + endStr + '</div>';
                }

                const noteHtml = payment.note ? '<div class="mt-1 ml-6 text-sm text-gray-600">' + payment.note + '</div>' : '';
                const paymentDataJson = JSON.stringify(payment).replace(/"/g, '&quot;');
                return \`
                    <div class="border-b border-gray-200 py-3 hover:bg-gray-50">
                        <div class="flex justify-between items-start gap-3">
                            <div class="flex-1">
                                <div class="flex items-center gap-2">
                                    <i class="fas fa-calendar-alt text-gray-400"></i>
                                    <span class="font-medium">\${formattedDate} \${formattedTime}</span>
                                    <span class="px-2 py-1 rounded text-xs font-medium \${typeClass}">\${typeLabel}</span>
                                </div>
                                \${periodHtml}
                                \${noteHtml}
                            </div>
                            <div class="flex items-center gap-3">
                                <div class="text-right">
                                    <div class="text-lg font-bold text-gray-900">\xA5\${payment.amount.toFixed(2)}</div>
                                </div>
                                <div class="flex gap-1">
                                    <button onclick="editPaymentRecord('\${subscription.id}', '\${payment.id}')"
                                            class="text-blue-600 hover:text-blue-800 px-2 py-1"
                                            title="\u7F16\u8F91">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button onclick="deletePaymentRecord('\${subscription.id}', '\${payment.id}')"
                                            class="text-red-600 hover:text-red-800 px-2 py-1"
                                            title="\u5220\u9664">
                                        <i class="fas fa-trash-alt"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                \`;
            }).join('');
        }

        const modalHtml = \`
            <div id="paymentHistoryModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" onclick="closePaymentHistoryModal(event)">
                <div class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white" onclick="event.stopPropagation()">
                    <div class="flex justify-between items-center pb-3 border-b">
                        <h3 class="text-xl font-semibold text-gray-900">
                            <i class="fas fa-history mr-2"></i>\${subscription.name} - \u652F\u4ED8\u5386\u53F2
                        </h3>
                        <button onclick="closePaymentHistoryModal()" class="text-gray-400 hover:text-gray-500">
                            <i class="fas fa-times text-2xl"></i>
                        </button>
                    </div>

                    <div class="mt-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 mb-4">
                        <div class="grid grid-cols-2 gap-4">
                            <div class="text-center">
                                <div class="text-sm text-gray-600">\u7D2F\u8BA1\u652F\u51FA</div>
                                <div class="text-2xl font-bold text-purple-600">\xA5\${totalAmount.toFixed(2)}</div>
                            </div>
                            <div class="text-center">
                                <div class="text-sm text-gray-600">\u652F\u4ED8\u6B21\u6570</div>
                                <div class="text-2xl font-bold text-blue-600">\${paymentCount}</div>
                            </div>
                        </div>
                    </div>

                    <div class="mt-4 max-h-96 overflow-y-auto">
                        \${paymentsHtml}
                    </div>

                    <div class="mt-4 flex justify-end">
                        <button onclick="closePaymentHistoryModal()" class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">
                            \u5173\u95ED
                        </button>
                    </div>
                </div>
            </div>
        \`;

        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }

    window.closePaymentHistoryModal = function(event) {
        if (event && event.target.id !== 'paymentHistoryModal') {
            return;
        }
        const modal = document.getElementById('paymentHistoryModal');
        if (modal) {
            modal.remove();
        }
    };

    window.deletePaymentRecord = async function(subscriptionId, paymentId) {
        if (!confirm('\u786E\u8BA4\u5220\u9664\u6B64\u652F\u4ED8\u8BB0\u5F55\uFF1F\u5220\u9664\u540E\u5C06\u91CD\u65B0\u8BA1\u7B97\u7EDF\u8BA1\u6570\u636E\u3002')) {
            return;
        }

        try {
            const response = await fetch(\`/api/subscriptions/\${subscriptionId}/payments/\${paymentId}\`, {
                method: 'DELETE'
            });
            const result = await response.json();

            if (result.success) {
                showToast(result.message || '\u652F\u4ED8\u8BB0\u5F55\u5DF2\u5220\u9664', 'success');
                // \u5173\u95ED\u5F53\u524D\u6A21\u6001\u6846
                closePaymentHistoryModal();
                // \u5237\u65B0\u8BA2\u9605\u5217\u8868
                await loadSubscriptions(false);
            } else {
                showToast(result.message || '\u5220\u9664\u5931\u8D25', 'error');
            }
        } catch (error) {
            console.error('\u5220\u9664\u652F\u4ED8\u8BB0\u5F55\u5931\u8D25:', error);
            showToast('\u5220\u9664\u65F6\u53D1\u751F\u9519\u8BEF', 'error');
        }
    };

    window.editPaymentRecord = async function(subscriptionId, paymentId) {
        try {
            // \u83B7\u53D6\u8BA2\u9605\u4FE1\u606F
            const subResponse = await fetch(\`/api/subscriptions/\${subscriptionId}\`);
            const subscription = await subResponse.json();

            // \u83B7\u53D6\u652F\u4ED8\u5386\u53F2
            const payResponse = await fetch(\`/api/subscriptions/\${subscriptionId}/payments\`);
            const payResult = await payResponse.json();

            const payment = payResult.payments.find(p => p.id === paymentId);
            if (!payment) {
                showToast('\u652F\u4ED8\u8BB0\u5F55\u4E0D\u5B58\u5728', 'error');
                return;
            }

            showEditPaymentModal(subscription, payment);
        } catch (error) {
            console.error('\u83B7\u53D6\u652F\u4ED8\u8BB0\u5F55\u5931\u8D25:', error);
            showToast('\u83B7\u53D6\u652F\u4ED8\u8BB0\u5F55\u65F6\u53D1\u751F\u9519\u8BEF', 'error');
        }
    };

    function showEditPaymentModal(subscription, payment) {
        const paymentDate = new Date(payment.date);
        const formattedDate = paymentDate.toISOString().split('T')[0];

        const modalHtml = \`
            <div id="editPaymentModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" onclick="closeEditPaymentModal(event)">
                <div class="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white" onclick="event.stopPropagation()">
                    <div class="flex justify-between items-center pb-3 border-b">
                        <h3 class="text-xl font-semibold text-gray-900">
                            <i class="fas fa-edit mr-2"></i>\u7F16\u8F91\u652F\u4ED8\u8BB0\u5F55
                        </h3>
                        <button onclick="closeEditPaymentModal()" class="text-gray-400 hover:text-gray-500">
                            <i class="fas fa-times text-2xl"></i>
                        </button>
                    </div>

                    <form id="editPaymentForm" class="mt-4 space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">\u8BA2\u9605\u540D\u79F0</label>
                            <input type="text" value="\${subscription.name}" disabled
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">\u652F\u4ED8\u65E5\u671F</label>
                            <input type="date" id="editPaymentDate" value="\${formattedDate}"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">\u652F\u4ED8\u91D1\u989D (\xA5)</label>
                            <input type="number" id="editPaymentAmount" value="\${payment.amount}" step="0.01" min="0"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">\u5907\u6CE8</label>
                            <input type="text" id="editPaymentNote" value="\${payment.note || ''}"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                        </div>

                        <div class="flex justify-end space-x-3 pt-3">
                            <button type="button" onclick="closeEditPaymentModal()"
                                    class="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md">
                                \u53D6\u6D88
                            </button>
                            <button type="submit" id="confirmEditBtn"
                                    class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md">
                                <i class="fas fa-check mr-1"></i>\u4FDD\u5B58
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        \`;

        document.body.insertAdjacentHTML('beforeend', modalHtml);

        // \u4FDD\u5B58\u4FE1\u606F\u5230\u8868\u5355
        document.getElementById('editPaymentForm').dataset.subscriptionId = subscription.id;
        document.getElementById('editPaymentForm').dataset.paymentId = payment.id;

        // \u7ED1\u5B9A\u8868\u5355\u63D0\u4EA4\u4E8B\u4EF6
        document.getElementById('editPaymentForm').addEventListener('submit', handleEditPaymentSubmit);
    }

    async function handleEditPaymentSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const subscriptionId = form.dataset.subscriptionId;
        const paymentId = form.dataset.paymentId;
        const confirmBtn = document.getElementById('confirmEditBtn');

        const paymentData = {
            date: document.getElementById('editPaymentDate').value,
            amount: parseFloat(document.getElementById('editPaymentAmount').value) || 0,
            note: document.getElementById('editPaymentNote').value
        };

        const originalBtnContent = confirmBtn.innerHTML;
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>\u4FDD\u5B58\u4E2D...';
        confirmBtn.disabled = true;

        try {
            const response = await fetch(\`/api/subscriptions/\${subscriptionId}/payments/\${paymentId}\`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(paymentData)
            });
            const result = await response.json();

            if (result.success) {
                showToast(result.message || '\u652F\u4ED8\u8BB0\u5F55\u5DF2\u66F4\u65B0', 'success');
                closeEditPaymentModal();
                closePaymentHistoryModal();
                await loadSubscriptions(false);
            } else {
                showToast(result.message || '\u66F4\u65B0\u5931\u8D25', 'error');
                confirmBtn.innerHTML = originalBtnContent;
                confirmBtn.disabled = false;
            }
        } catch (error) {
            console.error('\u66F4\u65B0\u652F\u4ED8\u8BB0\u5F55\u5931\u8D25:', error);
            showToast('\u66F4\u65B0\u65F6\u53D1\u751F\u9519\u8BEF', 'error');
            confirmBtn.innerHTML = originalBtnContent;
            confirmBtn.disabled = false;
        }
    }

    window.closeEditPaymentModal = function(event) {
        if (event && event.target.id !== 'editPaymentModal') {
            return;
        }
        const modal = document.getElementById('editPaymentModal');
        if (modal) {
            modal.remove();
        }
    };

    async function toggleSubscriptionStatus(e) {
      const id = e.target.dataset.id || e.target.parentElement.dataset.id;
      const action = e.target.dataset.action || e.target.parentElement.dataset.action;
      const isActivate = action === 'activate';
      
      const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
      const originalContent = button.innerHTML;
      button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>' + (isActivate ? '\u542F\u7528\u4E2D...' : '\u505C\u7528\u4E2D...');
      button.disabled = true;
      
      try {
        const response = await fetch('/api/subscriptions/' + id + '/toggle-status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ isActive: isActivate })
        });
        
        if (response.ok) {
          showToast((isActivate ? '\u542F\u7528' : '\u505C\u7528') + '\u6210\u529F', 'success');
          loadSubscriptions();
        } else {
          const error = await response.json();
          showToast((isActivate ? '\u542F\u7528' : '\u505C\u7528') + '\u5931\u8D25: ' + (error.message || '\u672A\u77E5\u9519\u8BEF'), 'error');
          button.innerHTML = originalContent;
          button.disabled = false;
        }
      } catch (error) {
        console.error((isActivate ? '\u542F\u7528' : '\u505C\u7528') + '\u8BA2\u9605\u5931\u8D25:', error);
        showToast((isActivate ? '\u542F\u7528' : '\u505C\u7528') + '\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5', 'error');
        button.innerHTML = originalContent;
        button.disabled = false;
      }
    }
    
    document.getElementById('addSubscriptionBtn').addEventListener('click', () => {
      document.getElementById('modalTitle').textContent = '\u6DFB\u52A0\u65B0\u8BA2\u9605';
      document.getElementById('subscriptionModal').classList.remove('hidden');

      document.getElementById('subscriptionForm').reset();
      document.getElementById('currency').value = 'CNY'; // \u9ED8\u8BA4\u8BBE\u7F6E\u4E3ACNY
      document.getElementById('subscriptionId').value = '';
      clearFieldErrors();

      const today = new Date().toISOString().split('T')[0]; // \u524D\u7AEF\u4F7F\u7528\u672C\u5730\u65F6\u95F4
      document.getElementById('startDate').value = today;
      document.getElementById('category').value = '';
      document.getElementById('reminderValue').value = '7';
      document.getElementById('reminderUnit').value = 'day';
      document.getElementById('isActive').checked = true;
      document.getElementById('autoRenew').checked = true;

      loadLunarPreference();
      calculateExpiryDate();
      setupModalEventListeners();
    });

    // \u81EA\u5B9A\u4E49\u65E5\u671F\u9009\u62E9\u5668\u529F\u80FD
    class CustomDatePicker {
      constructor(inputId, pickerId, calendarId, monthId, yearId, prevBtnId, nextBtnId) {
        console.log('CustomDatePicker \u6784\u9020\u51FD\u6570:', { inputId, pickerId, calendarId, monthId, yearId, prevBtnId, nextBtnId });
        
        this.input = document.getElementById(inputId);
        this.picker = document.getElementById(pickerId);
        this.calendar = document.getElementById(calendarId);
        this.monthElement = document.getElementById(monthId);
        this.yearElement = document.getElementById(yearId);
        this.prevBtn = document.getElementById(prevBtnId);
        this.nextBtn = document.getElementById(nextBtnId);
        
        // \u65B0\u589E\u5143\u7D20
        this.monthPicker = document.getElementById(pickerId.replace('Picker', 'MonthPicker'));
        this.yearPicker = document.getElementById(pickerId.replace('Picker', 'YearPicker'));
        this.backToCalendarBtn = document.getElementById(pickerId.replace('Picker', 'BackToCalendar'));
        this.backToCalendarFromYearBtn = document.getElementById(pickerId.replace('Picker', 'BackToCalendarFromYear'));
        this.goToTodayBtn = document.getElementById(pickerId.replace('Picker', 'GoToToday'));
        this.prevYearDecadeBtn = document.getElementById(pickerId.replace('Picker', 'PrevYearDecade'));
        this.nextYearDecadeBtn = document.getElementById(pickerId.replace('Picker', 'NextYearDecade'));
        this.yearRangeElement = document.getElementById(pickerId.replace('Picker', 'YearRange'));
        this.yearGrid = document.getElementById(pickerId.replace('Picker', 'YearGrid'));
        
        console.log('\u627E\u5230\u7684\u5143\u7D20:', {
          input: !!this.input,
          picker: !!this.picker,
          calendar: !!this.calendar,
          monthElement: !!this.monthElement,
          yearElement: !!this.yearElement,
          prevBtn: !!this.prevBtn,
          nextBtn: !!this.nextBtn
        });
        
        this.currentDate = new Date();
        this.selectedDate = null;
        this.currentView = 'calendar'; // 'calendar', 'month', 'year'
        this.yearDecade = Math.floor(this.currentDate.getFullYear() / 10) * 10;
        
        this.init();
      }
      
      init() {
        console.log('\u521D\u59CB\u5316\u65E5\u671F\u9009\u62E9\u5668\uFF0C\u8F93\u5165\u6846:', !!this.input, '\u9009\u62E9\u5668:', !!this.picker);
        
        // \u7ED1\u5B9A\u57FA\u672C\u4E8B\u4EF6
        if (this.input) {
          // \u79FB\u9664\u4E4B\u524D\u7684\u4E8B\u4EF6\u76D1\u542C\u5668\uFF08\u5982\u679C\u5B58\u5728\uFF09
          this.input.removeEventListener('click', this._forceShowHandler);
          this._forceShowHandler = () => this.forceShow();
          this.input.addEventListener('click', this._forceShowHandler);
          if (this._manualInputHandler) {
            this.input.removeEventListener('blur', this._manualInputHandler);
          }
          this._manualInputHandler = () => this.syncFromInputValue();
          this.input.addEventListener('blur', this._manualInputHandler);

          if (this._manualKeydownHandler) {
            this.input.removeEventListener('keydown', this._manualKeydownHandler);
          }
          this._manualKeydownHandler = (event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              this.syncFromInputValue();
            }
          };
          this.input.addEventListener('keydown', this._manualKeydownHandler);
        }
        
        if (this.prevBtn) {
          this.prevBtn.removeEventListener('click', this._prevHandler);
          this._prevHandler = () => this.previousMonth();
          this.prevBtn.addEventListener('click', this._prevHandler);
        }
        
        if (this.nextBtn) {
          this.nextBtn.removeEventListener('click', this._nextHandler);
          this._nextHandler = () => this.nextMonth();
          this.nextBtn.addEventListener('click', this._nextHandler);
        }
        
        // \u7ED1\u5B9A\u6708\u4EFD\u548C\u5E74\u4EFD\u70B9\u51FB\u4E8B\u4EF6
        if (this.monthElement) {
          this.monthElement.removeEventListener('click', this._showMonthHandler);
          this._showMonthHandler = () => this.showMonthPicker();
          this.monthElement.addEventListener('click', this._showMonthHandler);
        }
        
        if (this.yearElement) {
          this.yearElement.removeEventListener('click', this._showYearHandler);
          this._showYearHandler = () => this.showYearPicker();
          this.yearElement.addEventListener('click', this._showYearHandler);
        }
        
        // \u7ED1\u5B9A\u6708\u4EFD\u9009\u62E9\u5668\u4E8B\u4EF6
        if (this.monthPicker) {
          this.monthPicker.removeEventListener('click', this._monthSelectHandler);
          this._monthSelectHandler = (e) => {
            if (e.target.classList.contains('month-option')) {
              const month = parseInt(e.target.dataset.month);
              this.selectMonth(month);
            }
          };
          this.monthPicker.addEventListener('click', this._monthSelectHandler);
        }
        
        if (this.backToCalendarBtn) {
          this.backToCalendarBtn.removeEventListener('click', this._backToCalendarHandler);
          this._backToCalendarHandler = () => this.showCalendar();
          this.backToCalendarBtn.addEventListener('click', this._backToCalendarHandler);
        }
        
        if (this.backToCalendarFromYearBtn) {
          this.backToCalendarFromYearBtn.removeEventListener('click', this._backToCalendarFromYearHandler);
          this._backToCalendarFromYearHandler = () => this.showCalendar();
          this.backToCalendarFromYearBtn.addEventListener('click', this._backToCalendarFromYearHandler);
        }
        
        // \u7ED1\u5B9A\u5E74\u4EFD\u9009\u62E9\u5668\u4E8B\u4EF6
        if (this.prevYearDecadeBtn) {
        this.prevYearDecadeBtn.removeEventListener('click', this._prevYearDecadeHandler);
        this._prevYearDecadeHandler = (e) => {
            e.stopPropagation(); // \u9632\u6B62\u4E8B\u4EF6\u5192\u6CE1\u5230\u8868\u5355
            this.previousYearDecade();
        };
        this.prevYearDecadeBtn.addEventListener('click', this._prevYearDecadeHandler);
        }

        if (this.nextYearDecadeBtn) {
        this.nextYearDecadeBtn.removeEventListener('click', this._nextYearDecadeHandler);
        this._nextYearDecadeHandler = (e) => {
            e.stopPropagation(); // \u9632\u6B62\u4E8B\u4EF6\u5192\u6CE1\u5230\u8868\u5355
            this.nextYearDecade();
        };
        this.nextYearDecadeBtn.addEventListener('click', this._nextYearDecadeHandler);
}
        
        // \u7ED1\u5B9A\u56DE\u5230\u4ECA\u5929\u4E8B\u4EF6
        if (this.goToTodayBtn) {
          this.goToTodayBtn.removeEventListener('click', this._goToTodayHandler);
          this._goToTodayHandler = () => this.goToToday();
          this.goToTodayBtn.addEventListener('click', this._goToTodayHandler);
        }
        
        // \u70B9\u51FB\u5916\u90E8\u5173\u95ED
        if (this._outsideClickHandler) {
          document.removeEventListener('click', this._outsideClickHandler);
        }
        this._outsideClickHandler = (e) => {
          if (this.picker && !this.picker.contains(e.target) && !this.input.contains(e.target)) {
            console.log('\u70B9\u51FB\u5916\u90E8\uFF0C\u9690\u85CF\u65E5\u671F\u9009\u62E9\u5668');
            this.hide();
          }
        };
        document.addEventListener('click', this._outsideClickHandler);
        
        // \u521D\u59CB\u5316\u663E\u793A
        this.syncFromInputValue();
        this.render();
        this.renderYearGrid();
      }
      
      toggle() {
        console.log('toggle \u88AB\u8C03\u7528');
        console.log('picker \u5143\u7D20:', this.picker);
        console.log('picker \u7C7B\u540D:', this.picker ? this.picker.className : 'null');
        console.log('\u662F\u5426\u5305\u542B hidden:', this.picker ? this.picker.classList.contains('hidden') : 'null');
        
        if (this.picker && this.picker.classList.contains('hidden')) {
          console.log('\u663E\u793A\u65E5\u671F\u9009\u62E9\u5668');
          this.show();
        } else {
          console.log('\u9690\u85CF\u65E5\u671F\u9009\u62E9\u5668');
          this.hide();
        }
      }
      
      // \u5F3A\u5236\u663E\u793A\u65E5\u671F\u9009\u62E9\u5668
      forceShow() {
        console.log('forceShow \u88AB\u8C03\u7528');
        if (this.picker) {
          // \u786E\u4FDD\u9009\u62E9\u5668\u663E\u793A
          this.picker.classList.remove('hidden');
          // \u91CD\u7F6E\u5230\u65E5\u5386\u89C6\u56FE
          this.currentView = 'calendar';
          this.hideAllViews();
          this.render();
          console.log('\u65E5\u671F\u9009\u62E9\u5668\u5DF2\u663E\u793A');
        } else {
          console.error('\u65E5\u671F\u9009\u62E9\u5668\u5143\u7D20\u4E0D\u5B58\u5728');
        }
      }
      
      show() {
        if (this.picker) {
          this.picker.classList.remove('hidden');
          this.render();
        }
      }
      
      hide() {
        if (this.picker) {
          this.picker.classList.add('hidden');
        }
      }
      
      previousMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.render();
      }
      
      nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.render();
      }
      
      selectDate(date) {
        this.selectedDate = date;
        if (this.input) {
          // \u4F7F\u7528\u672C\u5730\u65F6\u95F4\u683C\u5F0F\u5316\uFF0C\u907F\u514D\u65F6\u533A\u95EE\u9898
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          this.input.value = year + '-' + month + '-' + day;
        }
        this.hide();
        
        // \u89E6\u53D1change\u4E8B\u4EF6\uFF0C\u4F46\u4E0D\u5192\u6CE1\u5230\u8868\u5355
        if (this.input) {
          const event = new Event('change', { bubbles: false });
          this.input.dispatchEvent(event);
        }
      }

      syncFromInputValue() {
        if (!this.input) {
          return;
        }
        const value = this.input.value.trim();
        if (!value) {
          this.selectedDate = null;
          return;
        }

        const match = value.match(/^(\\d{4})-(\\d{1,2})-(\\d{1,2})$/);
        if (!match) {
          if (typeof showToast === 'function') {
            showToast('\u65E5\u671F\u683C\u5F0F\u9700\u4E3A YYYY-MM-DD', 'warning');
          }
          return;
        }

        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        const parsed = new Date(year, month - 1, day);
        if (isNaN(parsed.getTime()) || parsed.getFullYear() !== year || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) {
          if (typeof showToast === 'function') {
            showToast('\u8BF7\u8F93\u5165\u6709\u6548\u7684\u65E5\u671F', 'warning');
          }
          return;
        }

        this.selectedDate = parsed;
        this.currentDate = new Date(parsed);
        this.render();

        const event = new Event('change', { bubbles: false });
        this.input.dispatchEvent(event);
      }
      
      render() {
        if (!this.monthElement || !this.yearElement || !this.calendar) return;
        
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // \u66F4\u65B0\u6708\u4EFD\u5E74\u4EFD\u663E\u793A
        this.monthElement.textContent = (month + 1) + '\u6708';
        this.yearElement.textContent = year;
        
        // \u6E05\u7A7A\u65E5\u5386
        this.calendar.innerHTML = '';
        
        // \u83B7\u53D6\u5F53\u6708\u7B2C\u4E00\u5929\u548C\u6700\u540E\u4E00\u5929
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        // \u751F\u6210\u65E5\u5386\u7F51\u683C
        for (let i = 0; i < 42; i++) {
          const date = new Date(startDate);
          date.setDate(startDate.getDate() + i);
          
          const dayElement = document.createElement('div');
          dayElement.className = 'calendar-day';
          
          // \u5224\u65AD\u662F\u5426\u662F\u5F53\u524D\u6708\u4EFD
          if (date.getMonth() !== month) {
            dayElement.classList.add('other-month');
          }
          
          // \u5224\u65AD\u662F\u5426\u662F\u4ECA\u5929
          const today = new Date();
          if (date.toDateString() === today.toDateString()) {
            dayElement.classList.add('today');
          }
          
          // \u5224\u65AD\u662F\u5426\u662F\u9009\u4E2D\u65E5\u671F
          if (this.selectedDate && date.toDateString() === this.selectedDate.toDateString()) {
            dayElement.classList.add('selected');
          }
          
          // \u83B7\u53D6\u519C\u5386\u4FE1\u606F
          let lunarText = '';
          try {
            const lunar = lunarCalendar.solar2lunar(date.getFullYear(), date.getMonth() + 1, date.getDate());
            if (lunar) {
              if (lunar.day === 1) {
                // \u521D\u4E00\uFF0C\u53EA\u663E\u793A\u6708\u4EFD
                lunarText = lunar.isLeap ? '\u95F0' + lunar.monthStr.replace('\u95F0', '') : lunar.monthStr;
              } else {
                // \u4E0D\u662F\u521D\u4E00\uFF0C\u663E\u793A\u65E5
                lunarText = lunar.dayStr;
              }
            }
          } catch (error) {
            console.error('\u519C\u5386\u8F6C\u6362\u9519\u8BEF:', error);
          }
          
          dayElement.innerHTML =
            '<div>' + date.getDate() + '</div>' +
            '<div class="lunar-text">' + lunarText + '</div>';
          
          dayElement.addEventListener('click', () => this.selectDate(date));
          
          this.calendar.appendChild(dayElement);
        }
      }
      
      // \u663E\u793A\u6708\u4EFD\u9009\u62E9\u5668
      showMonthPicker() {
        this.currentView = 'month';
        this.hideAllViews();
        if (this.monthPicker) {
          this.monthPicker.classList.remove('hidden');
          // \u9AD8\u4EAE\u5F53\u524D\u6708\u4EFD
          const monthOptions = this.monthPicker.querySelectorAll('.month-option');
          monthOptions.forEach((option, index) => {
            option.classList.remove('selected');
            if (index === this.currentDate.getMonth()) {
              option.classList.add('selected');
            }
          });
        }
      }
      
      // \u663E\u793A\u5E74\u4EFD\u9009\u62E9\u5668
      showYearPicker() {
        this.currentView = 'year';
        this.hideAllViews();
        if (this.yearPicker) {
          this.yearPicker.classList.remove('hidden');
        }
        this.renderYearGrid();
      }
      
      // \u663E\u793A\u65E5\u5386\u89C6\u56FE
      showCalendar() {
        this.currentView = 'calendar';
        this.hideAllViews();
        this.render();
      }
      
      // \u9690\u85CF\u6240\u6709\u89C6\u56FE
      hideAllViews() {
        if (this.monthPicker) this.monthPicker.classList.add('hidden');
        if (this.yearPicker) this.yearPicker.classList.add('hidden');
        // \u6CE8\u610F\uFF1A\u4E0D\u9690\u85CF\u65E5\u5386\u89C6\u56FE\uFF0C\u56E0\u4E3A\u5B83\u662F\u4E3B\u89C6\u56FE
      }
      
      // \u9009\u62E9\u6708\u4EFD
      selectMonth(month) {
        this.currentDate.setMonth(month);
        this.showCalendar();
      }
      
      // \u9009\u62E9\u5E74\u4EFD
      selectYear(year) {
        this.currentDate.setFullYear(year);
        this.showCalendar();
      }
      
      // \u4E0A\u4E00\u5341\u5E74
      previousYearDecade() {
        this.yearDecade -= 10;
        this.renderYearGrid();
      }
      
      // \u4E0B\u4E00\u5341\u5E74
      nextYearDecade() {
        this.yearDecade += 10;
        this.renderYearGrid();
      }
      
      // \u6E32\u67D3\u5E74\u4EFD\u7F51\u683C
      renderYearGrid() {
        if (!this.yearGrid || !this.yearRangeElement) return;
        
        const startYear = this.yearDecade;
        const endYear = this.yearDecade + 9;
        
        // \u66F4\u65B0\u5E74\u4EFD\u8303\u56F4\u663E\u793A
        this.yearRangeElement.textContent = startYear + '-' + endYear;
        
        // \u6E05\u7A7A\u5E74\u4EFD\u7F51\u683C
        this.yearGrid.innerHTML = '';
        
        // \u751F\u6210\u5E74\u4EFD\u6309\u94AE
        for (let year = startYear; year <= endYear; year++) {
          const yearBtn = document.createElement('button');
          yearBtn.type = 'button';
          yearBtn.className = 'year-option px-3 py-2 text-sm rounded hover:bg-gray-100';
          yearBtn.textContent = year;
          yearBtn.dataset.year = year;
          
          // \u9AD8\u4EAE\u5F53\u524D\u5E74\u4EFD
          if (year === this.currentDate.getFullYear()) {
            yearBtn.classList.add('bg-indigo-100', 'text-indigo-600');
          }
          
          // \u9650\u5236\u5E74\u4EFD\u8303\u56F4 1900-2100
          if (year < 1900 || year > 2100) {
            yearBtn.disabled = true;
            yearBtn.classList.add('opacity-50', 'cursor-not-allowed');
          } else {
            yearBtn.addEventListener('click', () => this.selectYear(year));
          }
          
          this.yearGrid.appendChild(yearBtn);
        }
      }
      
      // \u56DE\u5230\u4ECA\u5929
      goToToday() {
        this.currentDate = new Date();
        this.yearDecade = Math.floor(this.currentDate.getFullYear() / 10) * 10;
        this.showCalendar();
      }
      
      destroy() {
        this.hide();
        
        // \u6E05\u7406\u4E8B\u4EF6\u76D1\u542C\u5668
        if (this.input && this._forceShowHandler) {
          this.input.removeEventListener('click', this._forceShowHandler);
        }
        if (this.input && this._manualInputHandler) {
          this.input.removeEventListener('blur', this._manualInputHandler);
        }
        if (this.input && this._manualKeydownHandler) {
          this.input.removeEventListener('keydown', this._manualKeydownHandler);
        }
        if (this.prevBtn && this._prevHandler) {
          this.prevBtn.removeEventListener('click', this._prevHandler);
        }
        if (this.nextBtn && this._nextHandler) {
          this.nextBtn.removeEventListener('click', this._nextHandler);
        }
        if (this.monthElement && this._showMonthHandler) {
          this.monthElement.removeEventListener('click', this._showMonthHandler);
        }
        if (this.yearElement && this._showYearHandler) {
          this.yearElement.removeEventListener('click', this._showYearHandler);
        }
        if (this.monthPicker && this._monthSelectHandler) {
          this.monthPicker.removeEventListener('click', this._monthSelectHandler);
        }
        if (this.backToCalendarBtn && this._backToCalendarHandler) {
          this.backToCalendarBtn.removeEventListener('click', this._backToCalendarHandler);
        }
        if (this.backToCalendarFromYearBtn && this._backToCalendarFromYearHandler) {
          this.backToCalendarFromYearBtn.removeEventListener('click', this._backToCalendarFromYearHandler);
        }
        if (this.prevYearDecadeBtn && this._prevYearDecadeHandler) {
          this.prevYearDecadeBtn.removeEventListener('click', this._prevYearDecadeHandler);
        }
        if (this.nextYearDecadeBtn && this._nextYearDecadeHandler) {
          this.nextYearDecadeBtn.removeEventListener('click', this._nextYearDecadeHandler);
        }
        if (this.goToTodayBtn && this._goToTodayHandler) {
          this.goToTodayBtn.removeEventListener('click', this._goToTodayHandler);
        }
        if (this._outsideClickHandler) {
          document.removeEventListener('click', this._outsideClickHandler);
        }
      }
    }
    
    function setupModalEventListeners() {
      // \u83B7\u53D6DOM\u5143\u7D20
      const calculateExpiryBtn = document.getElementById('calculateExpiryBtn');
      const useLunar = document.getElementById('useLunar');
      const showLunar = document.getElementById('showLunar');
      const startDate = document.getElementById('startDate');
      const expiryDate = document.getElementById('expiryDate');
      const cancelBtn = document.getElementById('cancelBtn');
      
      // \u76F4\u63A5\u7ED1\u5B9A\u4E8B\u4EF6\u76D1\u542C\u5668\uFF08\u7B80\u5316\u5904\u7406\uFF0C\u907F\u514D\u91CD\u590D\u79FB\u9664\u7684\u95EE\u9898\uFF09
      if (calculateExpiryBtn) {
        calculateExpiryBtn.addEventListener('click', calculateExpiryDate);
      }
      if (useLunar) {
        useLunar.addEventListener('change', calculateExpiryDate);
      }
      if (showLunar) {
        showLunar.addEventListener('change', toggleLunarDisplay);
      }
      if (startDate) {
        startDate.addEventListener('change', () => updateLunarDisplay('startDate', 'startDateLunar'));
      }
      if (expiryDate) {
        expiryDate.addEventListener('change', () => updateLunarDisplay('expiryDate', 'expiryDateLunar'));
      }
      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
          document.getElementById('subscriptionModal').classList.add('hidden');
        });
      }
      // \u4E3A\u5468\u671F\u76F8\u5173\u5B57\u6BB5\u6DFB\u52A0\u4E8B\u4EF6\u76D1\u542C
      ['startDate', 'periodValue', 'periodUnit'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
          element.addEventListener('change', calculateExpiryDate);
        }
      });

      // \u521D\u59CB\u5316\u81EA\u5B9A\u4E49\u65E5\u671F\u9009\u62E9\u5668
      try {
        // \u5B89\u5168\u5730\u6E05\u7406\u4E4B\u524D\u7684\u5B9E\u4F8B
        if (window.startDatePicker && typeof window.startDatePicker.destroy === 'function') {
          window.startDatePicker.destroy();
        }
        if (window.expiryDatePicker && typeof window.expiryDatePicker.destroy === 'function') {
          window.expiryDatePicker.destroy();
        }
        
        // \u6E05\u7406\u5168\u5C40\u53D8\u91CF
        window.startDatePicker = null;
        window.expiryDatePicker = null;
        
        // \u786E\u4FDDDOM\u5143\u7D20\u5B58\u5728\u540E\u518D\u521B\u5EFA\u9009\u62E9\u5668
        setTimeout(() => {
          console.log('\u521B\u5EFA\u5F00\u59CB\u65E5\u671F\u9009\u62E9\u5668...');
          window.startDatePicker = new CustomDatePicker(
            'startDate', 'startDatePicker', 'startDateCalendar', 
            'startDateMonth', 'startDateYear', 'startDatePrevMonth', 'startDateNextMonth'
          );
          
          console.log('\u521B\u5EFA\u5230\u671F\u65E5\u671F\u9009\u62E9\u5668...');
          window.expiryDatePicker = new CustomDatePicker(
            'expiryDate', 'expiryDatePicker', 'expiryDateCalendar', 
            'expiryDateMonth', 'expiryDateYear', 'expiryDatePrevMonth', 'expiryDateNextMonth'
          );
          
          console.log('\u65E5\u671F\u9009\u62E9\u5668\u521D\u59CB\u5316\u5B8C\u6210');
        }, 50);
      } catch (error) {
        console.error('\u521D\u59CB\u5316\u65E5\u671F\u9009\u62E9\u5668\u5931\u8D25:', error);
        // \u786E\u4FDD\u6E05\u7406\u5931\u8D25\u7684\u5B9E\u4F8B
        window.startDatePicker = null;
        window.expiryDatePicker = null;
      }
    }

	// 3. \u65B0\u589E\u4FEE\u6539\uFF0C calculateExpiryDate \u51FD\u6570\uFF0C\u652F\u6301\u519C\u5386\u5468\u671F\u63A8\u7B97     
	function calculateExpiryDate() {
	  const startDate = document.getElementById('startDate').value;
	  const periodValue = parseInt(document.getElementById('periodValue').value);
	  const periodUnit = document.getElementById('periodUnit').value;
	  const useLunar = document.getElementById('useLunar').checked;

	  if (!startDate || !periodValue || !periodUnit) {
		return;
	  }

	  if (useLunar) {
		// \u519C\u5386\u63A8\u7B97
		const start = new Date(startDate);
		const lunar = lunarCalendar.solar2lunar(start.getFullYear(), start.getMonth() + 1, start.getDate());
		let nextLunar = addLunarPeriod(lunar, periodValue, periodUnit);
		const solar = lunar2solar(nextLunar);
		
		// \u4F7F\u7528\u4E0E\u516C\u5386\u76F8\u540C\u7684\u65B9\u5F0F\u521B\u5EFA\u65E5\u671F  
		const expiry = new Date(startDate); // \u4ECE\u539F\u59CB\u65E5\u671F\u5F00\u59CB  
		expiry.setFullYear(solar.year);  
		expiry.setMonth(solar.month - 1);  
		expiry.setDate(solar.day);  
		document.getElementById('expiryDate').value = expiry.toISOString().split('T')[0];
		console.log('start:', start);
		console.log('nextLunar:', nextLunar);
		console.log('expiry:', expiry);
		console.log('expiryDate:', document.getElementById('expiryDate').value);
		
		console.log('solar from lunar2solar:', solar);  
		console.log('solar.year:', solar.year, 'solar.month:', solar.month, 'solar.day:', solar.day);
		console.log('expiry.getTime():', expiry.getTime());  
		console.log('expiry.toString():', expiry.toString());
		
		
	  } else {
		// \u516C\u5386\u63A8\u7B97
		const start = new Date(startDate);
		const expiry = new Date(start);
		if (periodUnit === 'day') {
		  expiry.setDate(start.getDate() + periodValue);
		} else if (periodUnit === 'month') {
		  expiry.setMonth(start.getMonth() + periodValue);
		} else if (periodUnit === 'year') {
		  expiry.setFullYear(start.getFullYear() + periodValue);
		}
		document.getElementById('expiryDate').value = expiry.toISOString().split('T')[0];
		console.log('start:', start);
		console.log('expiry:', expiry);
		console.log('expiryDate:', document.getElementById('expiryDate').value);
	  }

	  // \u66F4\u65B0\u519C\u5386\u663E\u793A
	  updateLunarDisplay('startDate', 'startDateLunar');
	  updateLunarDisplay('expiryDate', 'expiryDateLunar');
	}
    
    document.getElementById('closeModal').addEventListener('click', () => {
      document.getElementById('subscriptionModal').classList.add('hidden');
    });
    
    // \u7981\u6B62\u70B9\u51FB\u5F39\u7A97\u5916\u533A\u57DF\u5173\u95ED\u5F39\u7A97\uFF0C\u9632\u6B62\u8BEF\u64CD\u4F5C\u4E22\u5931\u5185\u5BB9
    // document.getElementById('subscriptionModal').addEventListener('click', (event) => {
    //   if (event.target === document.getElementById('subscriptionModal')) {
    //     document.getElementById('subscriptionModal').classList.add('hidden');
    //   }
    // });
    
	
	// 4. \u65B0\u589E\u4FEE\u6539\uFF0C\u76D1\u542C useLunar \u590D\u9009\u6846\u53D8\u5316\u65F6\u4E5F\u81EA\u52A8\u91CD\u65B0\u8BA1\u7B97
	// \u6CE8\u610F\uFF1A\u8FD9\u4E2A\u4E8B\u4EF6\u76D1\u542C\u5668\u5DF2\u7ECF\u5728 setupModalEventListeners \u4E2D\u5904\u7406\u4E86   
   // \u65B0\u589E\u4FEE\u6539\uFF0C\u8868\u5355\u63D0\u4EA4\u65F6\u5E26\u4E0A useLunar \u5B57\u6BB5
    document.getElementById('subscriptionForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      
      if (!validateForm()) {
        return;
      }
      
      const id = document.getElementById('subscriptionId').value;
      const reminderUnit = document.getElementById('reminderUnit').value;
      const reminderValue = Number(document.getElementById('reminderValue').value) || 0;

      const subscription = {
        name: document.getElementById('name').value.trim(),
        customType: document.getElementById('customType').value.trim(),
        category: document.getElementById('category').value.trim(),
        notes: document.getElementById('notes').value.trim() || '',
        currency: document.getElementById('currency').value, // \u65B0\u589E\u4FEE\u6539\uFF0C\u8868\u5355\u63D0\u4EA4\u65F6\u5E26\u4E0A currency \u5B57\u6BB5
        amount: document.getElementById('amount').value ? parseFloat(document.getElementById('amount').value) : null,
        isActive: document.getElementById('isActive').checked,
        autoRenew: document.getElementById('autoRenew').checked,
        startDate: document.getElementById('startDate').value,
        expiryDate: document.getElementById('expiryDate').value,
        periodValue: Number(document.getElementById('periodValue').value),
        periodUnit: document.getElementById('periodUnit').value,
        reminderUnit: reminderUnit,
        reminderValue: reminderValue,
        reminderDays: reminderUnit === 'day' ? reminderValue : 0,
        reminderHours: reminderUnit === 'hour' ? reminderValue : undefined,
        useLunar: document.getElementById('useLunar').checked
      };
      
      const submitButton = e.target.querySelector('button[type="submit"]');
      const originalContent = submitButton.innerHTML;
      submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>' + (id ? '\u66F4\u65B0\u4E2D...' : '\u4FDD\u5B58\u4E2D...');
      submitButton.disabled = true;
      
      try {
        const url = id ? '/api/subscriptions/' + id : '/api/subscriptions';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
          method: method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(subscription)
        });
        
        const result = await response.json();
        
        if (result.success) {
          showToast((id ? '\u66F4\u65B0' : '\u6DFB\u52A0') + '\u8BA2\u9605\u6210\u529F', 'success');
          document.getElementById('subscriptionModal').classList.add('hidden');
          loadSubscriptions();
        } else {
          showToast((id ? '\u66F4\u65B0' : '\u6DFB\u52A0') + '\u8BA2\u9605\u5931\u8D25: ' + (result.message || '\u672A\u77E5\u9519\u8BEF'), 'error');
        }
      } catch (error) {
        console.error((id ? '\u66F4\u65B0' : '\u6DFB\u52A0') + '\u8BA2\u9605\u5931\u8D25:', error);
        showToast((id ? '\u66F4\u65B0' : '\u6DFB\u52A0') + '\u8BA2\u9605\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5', 'error');
      } finally {
        submitButton.innerHTML = originalContent;
        submitButton.disabled = false;
      }
    });
    
	    // \u65B0\u589E\u4FEE\u6539\uFF0C\u7F16\u8F91\u8BA2\u9605\u65F6\u56DE\u663E useLunar \u5B57\u6BB5
    async function editSubscription(e) {
      const id = e.target.dataset.id || e.target.parentElement.dataset.id;
      
      try {
        const response = await fetch('/api/subscriptions/' + id);
        const subscription = await response.json();
        
        if (subscription) {
          document.getElementById('modalTitle').textContent = '\u7F16\u8F91\u8BA2\u9605';
          document.getElementById('subscriptionId').value = subscription.id;
          document.getElementById('name').value = subscription.name;
          document.getElementById('customType').value = subscription.customType || '';
          document.getElementById('category').value = subscription.category || '';
          document.getElementById('notes').value = subscription.notes || '';
          document.getElementById('amount').value = subscription.amount || '';
          document.getElementById('currency').value = subscription.currency || 'CNY'; // \u9ED8\u8BA4\u8BBE\u7F6E\u4E3A CNY
          document.getElementById('isActive').checked = subscription.isActive !== false;
          document.getElementById('autoRenew').checked = subscription.autoRenew !== false;
          document.getElementById('startDate').value = subscription.startDate ? subscription.startDate.split('T')[0] : '';
          document.getElementById('expiryDate').value = subscription.expiryDate ? subscription.expiryDate.split('T')[0] : '';
          document.getElementById('periodValue').value = subscription.periodValue || 1;
          document.getElementById('periodUnit').value = subscription.periodUnit || 'month';
          const reminderUnit = subscription.reminderUnit || (subscription.reminderHours !== undefined ? 'hour' : 'day');
          let reminderValue;
          if (reminderUnit === 'hour') {
            if (subscription.reminderValue !== undefined && subscription.reminderValue !== null) {
              reminderValue = subscription.reminderValue;
            } else if (subscription.reminderHours !== undefined) {
              reminderValue = subscription.reminderHours;
            } else {
              reminderValue = 0;
            }
          } else {
            if (subscription.reminderValue !== undefined && subscription.reminderValue !== null) {
              reminderValue = subscription.reminderValue;
            } else if (subscription.reminderDays !== undefined) {
              reminderValue = subscription.reminderDays;
            } else {
              reminderValue = 7;
            }
          }
          document.getElementById('reminderUnit').value = reminderUnit;
          document.getElementById('reminderValue').value = reminderValue;
          document.getElementById('useLunar').checked = !!subscription.useLunar;
          
          clearFieldErrors();
          loadLunarPreference();
          document.getElementById('subscriptionModal').classList.remove('hidden');
          
          // \u91CD\u8981\uFF1A\u7F16\u8F91\u8BA2\u9605\u65F6\u4E5F\u9700\u8981\u91CD\u65B0\u8BBE\u7F6E\u4E8B\u4EF6\u76D1\u542C\u5668
          setupModalEventListeners();

          // \u66F4\u65B0\u519C\u5386\u663E\u793A
          setTimeout(() => {
            updateLunarDisplay('startDate', 'startDateLunar');
            updateLunarDisplay('expiryDate', 'expiryDateLunar');
          }, 100);
        }
      } catch (error) {
        console.error('\u83B7\u53D6\u8BA2\u9605\u4FE1\u606F\u5931\u8D25:', error);
        showToast('\u83B7\u53D6\u8BA2\u9605\u4FE1\u606F\u5931\u8D25', 'error');
      }
    }
    
    async function deleteSubscription(e) {
      const id = e.target.dataset.id || e.target.parentElement.dataset.id;
      
      if (!confirm('\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u4E2A\u8BA2\u9605\u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002')) {
        return;
      }
      
      const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
      const originalContent = button.innerHTML;
      button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>\u5220\u9664\u4E2D...';
      button.disabled = true;
      
      try {
        const response = await fetch('/api/subscriptions/' + id, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          showToast('\u5220\u9664\u6210\u529F', 'success');
          loadSubscriptions();
        } else {
          const error = await response.json();
          showToast('\u5220\u9664\u5931\u8D25: ' + (error.message || '\u672A\u77E5\u9519\u8BEF'), 'error');
          button.innerHTML = originalContent;
          button.disabled = false;
        }
      } catch (error) {
        console.error('\u5220\u9664\u8BA2\u9605\u5931\u8D25:', error);
        showToast('\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5', 'error');
        button.innerHTML = originalContent;
        button.disabled = false;
      }
    }
    
    // \u5168\u5C40\u65F6\u533A\u914D\u7F6E
    let globalTimezone = 'UTC';
    
    // \u68C0\u6D4B\u65F6\u533A\u66F4\u65B0
    function checkTimezoneUpdate() {
      const lastUpdate = localStorage.getItem('timezoneUpdated');
      if (lastUpdate) {
        const updateTime = parseInt(lastUpdate);
        const currentTime = Date.now();
        // \u5982\u679C\u65F6\u533A\u66F4\u65B0\u53D1\u751F\u5728\u6700\u8FD15\u79D2\u5185\uFF0C\u5219\u5237\u65B0\u9875\u9762
        if (currentTime - updateTime < 5000) {
          localStorage.removeItem('timezoneUpdated');
          window.location.reload();
        }
      }
    }
    
    // \u9875\u9762\u52A0\u8F7D\u65F6\u68C0\u67E5\u65F6\u533A\u66F4\u65B0
    window.addEventListener('load', () => {
      checkTimezoneUpdate();
      loadSubscriptions();
    });
    
    // \u5B9A\u671F\u68C0\u67E5\u65F6\u533A\u66F4\u65B0\uFF08\u6BCF2\u79D2\u68C0\u67E5\u4E00\u6B21\uFF09
    setInterval(checkTimezoneUpdate, 2000);

    // \u5B9E\u65F6\u663E\u793A\u7CFB\u7EDF\u65F6\u95F4\u548C\u65F6\u533A
    async function showSystemTime() {
      try {
        // \u83B7\u53D6\u540E\u53F0\u914D\u7F6E\u7684\u65F6\u533A
        const response = await fetch('/api/config');
        const config = await response.json();
        globalTimezone = config.TIMEZONE || 'UTC';
        
        // \u683C\u5F0F\u5316\u5F53\u524D\u65F6\u95F4
        function formatTime(dt, tz) {
          return dt.toLocaleString('zh-CN', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
        }
        function formatTimezoneDisplay(tz) {
          try {
            // \u4F7F\u7528\u66F4\u51C6\u786E\u7684\u65F6\u533A\u504F\u79FB\u8BA1\u7B97\u65B9\u6CD5
            const now = new Date();
            const dtf = new Intl.DateTimeFormat('en-US', {
              timeZone: tz,
              hour12: false,
              year: 'numeric', month: '2-digit', day: '2-digit',
              hour: '2-digit', minute: '2-digit', second: '2-digit'
            });
            const parts = dtf.formatToParts(now);
            const get = type => Number(parts.find(x => x.type === type).value);
            const target = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
            const utc = now.getTime();
            const offset = Math.round((target - utc) / (1000 * 60 * 60));
            
            // \u65F6\u533A\u4E2D\u6587\u540D\u79F0\u6620\u5C04
            const timezoneNames = {
              'UTC': '\u4E16\u754C\u6807\u51C6\u65F6\u95F4',
              'Asia/Shanghai': '\u4E2D\u56FD\u6807\u51C6\u65F6\u95F4',
              'Asia/Hong_Kong': '\u9999\u6E2F\u65F6\u95F4',
              'Asia/Taipei': '\u53F0\u5317\u65F6\u95F4',
              'Asia/Singapore': '\u65B0\u52A0\u5761\u65F6\u95F4',
              'Asia/Tokyo': '\u65E5\u672C\u65F6\u95F4',
              'Asia/Seoul': '\u97E9\u56FD\u65F6\u95F4',
              'America/New_York': '\u7F8E\u56FD\u4E1C\u90E8\u65F6\u95F4',
              'America/Los_Angeles': '\u7F8E\u56FD\u592A\u5E73\u6D0B\u65F6\u95F4',
              'America/Chicago': '\u7F8E\u56FD\u4E2D\u90E8\u65F6\u95F4',
              'America/Denver': '\u7F8E\u56FD\u5C71\u5730\u65F6\u95F4',
              'Europe/London': '\u82F1\u56FD\u65F6\u95F4',
              'Europe/Paris': '\u5DF4\u9ECE\u65F6\u95F4',
              'Europe/Berlin': '\u67CF\u6797\u65F6\u95F4',
              'Europe/Moscow': '\u83AB\u65AF\u79D1\u65F6\u95F4',
              'Australia/Sydney': '\u6089\u5C3C\u65F6\u95F4',
              'Australia/Melbourne': '\u58A8\u5C14\u672C\u65F6\u95F4',
              'Pacific/Auckland': '\u5965\u514B\u5170\u65F6\u95F4'
            };
            
            const offsetStr = offset >= 0 ? '+' + offset : offset;
            const timezoneName = timezoneNames[tz] || tz;
            return timezoneName + ' (UTC' + offsetStr + ')';
          } catch (error) {
            console.error('\u683C\u5F0F\u5316\u65F6\u533A\u663E\u793A\u5931\u8D25:', error);
            return tz;
          }
        }
        function update() {
          const now = new Date();
          const timeStr = formatTime(now, globalTimezone);
          const tzStr = formatTimezoneDisplay(globalTimezone);
          const el = document.getElementById('systemTimeDisplay');
          if (el) {
            el.textContent = timeStr + '  ' + tzStr;
          }
        }
        update();
        // \u6BCF\u79D2\u5237\u65B0
        setInterval(update, 1000);
        
        // \u5B9A\u671F\u68C0\u67E5\u65F6\u533A\u53D8\u5316\u5E76\u91CD\u65B0\u52A0\u8F7D\u8BA2\u9605\u5217\u8868\uFF08\u6BCF30\u79D2\u68C0\u67E5\u4E00\u6B21\uFF09
        setInterval(async () => {
          try {
            const response = await fetch('/api/config');
            const config = await response.json();
            const newTimezone = config.TIMEZONE || 'UTC';
            
            if (globalTimezone !== newTimezone) {
              globalTimezone = newTimezone;
              console.log('\u65F6\u533A\u5DF2\u66F4\u65B0\u4E3A:', globalTimezone);
              // \u91CD\u65B0\u52A0\u8F7D\u8BA2\u9605\u5217\u8868\u4EE5\u66F4\u65B0\u5929\u6570\u8BA1\u7B97
              loadSubscriptions();
            }
          } catch (error) {
            console.error('\u68C0\u67E5\u65F6\u533A\u66F4\u65B0\u5931\u8D25:', error);
          }
        }, 30000);
        
        // \u521D\u59CB\u52A0\u8F7D\u8BA2\u9605\u5217\u8868
        loadSubscriptions();
      } catch (e) {
        // \u51FA\u9519\u65F6\u663E\u793A\u672C\u5730\u65F6\u95F4
        const el = document.getElementById('systemTimeDisplay');
        if (el) {
          el.textContent = new Date().toLocaleString();
        }
      }
    }
    showSystemTime();
  <\/script>
</body>
</html>
`;
var configPage = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\u7CFB\u7EDF\u914D\u7F6E - \u8BA2\u9605\u7BA1\u7406\u7CFB\u7EDF</title>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/2.2.19/tailwind.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
  <style>
    .btn-primary { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); transition: all 0.3s; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-secondary { background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%); transition: all 0.3s; }
    .btn-secondary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    
    .toast {
      position: fixed; top: 20px; right: 20px; padding: 12px 20px; border-radius: 8px;
      color: white; font-weight: 500; z-index: 1000; transform: translateX(400px);
      transition: all 0.3s ease-in-out; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .toast.show { transform: translateX(0); }
    .toast.success { background-color: #10b981; }
    .toast.error { background-color: #ef4444; }
    .toast.info { background-color: #3b82f6; }
    .toast.warning { background-color: #f59e0b; }
    
    .config-section { 
      border: 1px solid #e5e7eb; 
      border-radius: 8px; 
      padding: 16px; 
      margin-bottom: 24px; 
    }
    .config-section.active { 
      background-color: #f8fafc; 
      border-color: #6366f1; 
    }
    .config-section.inactive { 
      background-color: #f9fafb; 
      opacity: 0.7; 
    }
  </style>
</head>
<body class="bg-gray-100 min-h-screen">
  <div id="toast-container"></div>

  <nav class="bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <i class="fas fa-calendar-check text-indigo-600 text-2xl mr-2"></i>
          <span class="font-bold text-xl text-gray-800">\u8BA2\u9605\u7BA1\u7406\u7CFB\u7EDF</span>
          <span id="systemTimeDisplay" class="ml-4 text-base text-indigo-600 font-normal"></span>
        </div>
        <div class="flex items-center space-x-4">
          <a href="/admin/dashboard" class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-chart-line mr-1"></i>\u4EEA\u8868\u76D8
          </a>
          <a href="/admin" class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-list mr-1"></i>\u8BA2\u9605\u5217\u8868
          </a>
          <a href="/admin/config" class="text-indigo-600 border-b-2 border-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-cog mr-1"></i>\u7CFB\u7EDF\u914D\u7F6E
          </a>
          <a href="/api/logout" class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-sign-out-alt mr-1"></i>\u9000\u51FA\u767B\u5F55
          </a>
        </div>
      </div>
    </div>
  </nav>
  
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="bg-white rounded-lg shadow-md p-6">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">\u7CFB\u7EDF\u914D\u7F6E</h2>
      
      <form id="configForm" class="space-y-8">
        <div class="border-b border-gray-200 pb-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">\u7BA1\u7406\u5458\u8D26\u6237</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="adminUsername" class="block text-sm font-medium text-gray-700">\u7528\u6237\u540D</label>
              <input type="text" id="adminUsername" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
            </div>
            <div>
              <label for="adminPassword" class="block text-sm font-medium text-gray-700">\u5BC6\u7801</label>
              <input type="password" id="adminPassword" placeholder="\u5982\u4E0D\u4FEE\u6539\u5BC6\u7801\uFF0C\u8BF7\u7559\u7A7A" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <p class="mt-1 text-sm text-gray-500">\u7559\u7A7A\u8868\u793A\u4E0D\u4FEE\u6539\u5F53\u524D\u5BC6\u7801</p>
            </div>
          </div>
        </div>
        
        <div class="border-b border-gray-200 pb-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">\u663E\u793A\u8BBE\u7F6E</h3>
          
          
          <div class="mb-6">
            <label class="inline-flex items-center">
              <input type="checkbox" id="showLunarGlobal" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" checked>
              <span class="ml-2 text-sm text-gray-700">\u5728\u901A\u77E5\u4E2D\u663E\u793A\u519C\u5386\u65E5\u671F</span>
            </label>
            <p class="mt-1 text-sm text-gray-500">\u63A7\u5236\u662F\u5426\u5728\u901A\u77E5\u6D88\u606F\u4E2D\u5305\u542B\u519C\u5386\u65E5\u671F\u4FE1\u606F</p>
          </div>
        </div>


        <div class="border-b border-gray-200 pb-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">\u65F6\u533A\u8BBE\u7F6E</h3>
          <div class="mb-6">
          <label for="timezone" class="block text-sm font-medium text-gray-700 mb-1">\u65F6\u533A\u9009\u62E9</label>
          <select id="timezone" name="timezone" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
            <option value="UTC">\u4E16\u754C\u6807\u51C6\u65F6\u95F4\uFF08UTC+0\uFF09</option>
            <option value="Asia/Shanghai">\u4E2D\u56FD\u6807\u51C6\u65F6\u95F4\uFF08UTC+8\uFF09</option>
            <option value="Asia/Hong_Kong">\u9999\u6E2F\u65F6\u95F4\uFF08UTC+8\uFF09</option>
            <option value="Asia/Taipei">\u53F0\u5317\u65F6\u95F4\uFF08UTC+8\uFF09</option>
            <option value="Asia/Singapore">\u65B0\u52A0\u5761\u65F6\u95F4\uFF08UTC+8\uFF09</option>
            <option value="Asia/Tokyo">\u65E5\u672C\u65F6\u95F4\uFF08UTC+9\uFF09</option>
            <option value="Asia/Seoul">\u97E9\u56FD\u65F6\u95F4\uFF08UTC+9\uFF09</option>
            <option value="America/New_York">\u7F8E\u56FD\u4E1C\u90E8\u65F6\u95F4\uFF08UTC-5\uFF09</option>
            <option value="America/Chicago">\u7F8E\u56FD\u4E2D\u90E8\u65F6\u95F4\uFF08UTC-6\uFF09</option>
            <option value="America/Denver">\u7F8E\u56FD\u5C71\u5730\u65F6\u95F4\uFF08UTC-7\uFF09</option>
            <option value="America/Los_Angeles">\u7F8E\u56FD\u592A\u5E73\u6D0B\u65F6\u95F4\uFF08UTC-8\uFF09</option>
            <option value="Europe/London">\u82F1\u56FD\u65F6\u95F4\uFF08UTC+0\uFF09</option>
            <option value="Europe/Paris">\u5DF4\u9ECE\u65F6\u95F4\uFF08UTC+1\uFF09</option>
            <option value="Europe/Berlin">\u67CF\u6797\u65F6\u95F4\uFF08UTC+1\uFF09</option>
            <option value="Europe/Moscow">\u83AB\u65AF\u79D1\u65F6\u95F4\uFF08UTC+3\uFF09</option>
            <option value="Australia/Sydney">\u6089\u5C3C\u65F6\u95F4\uFF08UTC+10\uFF09</option>
            <option value="Australia/Melbourne">\u58A8\u5C14\u672C\u65F6\u95F4\uFF08UTC+10\uFF09</option>
            <option value="Pacific/Auckland">\u5965\u514B\u5170\u65F6\u95F4\uFF08UTC+12\uFF09</option>
          </select>
            <p class="mt-1 text-sm text-gray-500">\u9009\u62E9\u9700\u8981\u4F7F\u7528\u65F6\u533A\uFF0C\u7CFB\u7EDF\u4F1A\u6309\u8BE5\u65F6\u533A\u8BA1\u7B97\u5269\u4F59\u65F6\u95F4\uFF08\u63D0\u9192 Cron \u4ECD\u57FA\u4E8E UTC\uFF0C\u8BF7\u5728 Cloudflare \u63A7\u5236\u53F0\u6362\u7B97\u89E6\u53D1\u65F6\u95F4\uFF09</p>
          </div>
        </div>

        
        <div class="border-b border-gray-200 pb-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">\u901A\u77E5\u8BBE\u7F6E</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label for="notificationHours" class="block text-sm font-medium text-gray-700">\u901A\u77E5\u65F6\u6BB5\uFF08UTC\uFF09</label>
              <input type="text" id="notificationHours" placeholder="\u4F8B\u5982\uFF1A08, 12, 20 \u6216\u8F93\u5165 * \u8868\u793A\u5168\u5929"
                class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <p class="mt-1 text-sm text-gray-500">\u53EF\u8F93\u5165\u591A\u4E2A\u5C0F\u65F6\uFF0C\u4F7F\u7528\u9017\u53F7\u6216\u7A7A\u683C\u5206\u9694\uFF1B\u7559\u7A7A\u5219\u9ED8\u8BA4\u6BCF\u5929\u6267\u884C\u4E00\u6B21\u4EFB\u52A1\u5373\u53EF</p>
            </div>
            <div class="bg-indigo-50 border border-indigo-100 rounded-md p-3 text-sm text-indigo-700">
              <p class="font-medium mb-1">\u63D0\u793A</p>
              <p>Cloudflare Workers Cron \u4EE5 UTC \u8BA1\u7B97\uFF0C\u4F8B\u5982\u5317\u4EAC\u65F6\u95F4 08:00 \u9700\u8BBE\u7F6E Cron \u4E3A <code>0 0 * * *</code> \u5E76\u5728\u6B64\u586B\u5165 08\u3002</p>
              <p class="mt-1">\u82E5 Cron \u5DF2\u8BBE\u7F6E\u4E3A\u6BCF\u5C0F\u65F6\u6267\u884C\uFF0C\u53EF\u7528\u8BE5\u5B57\u6BB5\u9650\u5236\u5B9E\u9645\u53D1\u9001\u63D0\u9192\u7684\u5C0F\u65F6\u6BB5\u3002</p>
            </div>
          </div>
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-3">\u901A\u77E5\u65B9\u5F0F\uFF08\u53EF\u591A\u9009\uFF09</label>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="telegram" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">Telegram</span>
              </label>
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="notifyx" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" checked>
                <span class="ml-2 text-sm text-gray-700 font-semibold">NotifyX</span>
              </label>
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="webhook" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">Webhook \u901A\u77E5</span>
              </label>
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="wechatbot" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA</span>
              </label>
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="email" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">\u90AE\u4EF6\u901A\u77E5</span>
              </label>
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="bark" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">Bark</span>
              </label>
            </div>
            <div class="mt-2 flex flex-wrap gap-4">
              <a href="https://www.notifyx.cn/" target="_blank" class="text-indigo-600 hover:text-indigo-800 text-sm">
                <i class="fas fa-external-link-alt ml-1"></i> NotifyX\u5B98\u7F51
              </a>
              <a href="https://webhook.site" target="_blank" class="text-indigo-600 hover:text-indigo-800 text-sm">
                <i class="fas fa-external-link-alt ml-1"></i> Webhook \u8C03\u8BD5\u5DE5\u5177
              </a>
              <a href="https://developer.work.weixin.qq.com/document/path/91770" target="_blank" class="text-indigo-600 hover:text-indigo-800 text-sm">
                <i class="fas fa-external-link-alt ml-1"></i> \u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA\u6587\u6863
              </a>
              <a href="https://developers.cloudflare.com/workers/tutorials/send-emails-with-resend/" target="_blank" class="text-indigo-600 hover:text-indigo-800 text-sm">
                <i class="fas fa-external-link-alt ml-1"></i> \u83B7\u53D6 Resend API Key
              </a>
              <a href="https://apps.apple.com/cn/app/bark-customed-notifications/id1403753865" target="_blank" class="text-indigo-600 hover:text-indigo-800 text-sm">
                <i class="fas fa-external-link-alt ml-1"></i> Bark iOS\u5E94\u7528
              </a>
            </div>
          </div>

          <div class="mb-6">
            <label for="thirdPartyToken" class="block text-sm font-medium text-gray-700">\u7B2C\u4E09\u65B9 API \u8BBF\u95EE\u4EE4\u724C</label>
            <div class="mt-1 flex flex-col sm:flex-row sm:items-center gap-3">
              <input type="text" id="thirdPartyToken" placeholder="\u5EFA\u8BAE\u4F7F\u7528\u968F\u673A\u5B57\u7B26\u4E32\uFF0C\u4F8B\u5982\uFF1AiH5s9vB3..."
                class="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <button type="button" id="generateThirdPartyToken" class="btn-info text-white px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap">
                <i class="fas fa-magic mr-2"></i>\u751F\u6210\u4EE4\u724C
              </button>
            </div>
            <p class="mt-1 text-sm text-gray-500">\u8C03\u7528 /api/notify/{token} \u63A5\u53E3\u65F6\u9700\u643A\u5E26\u6B64\u4EE4\u724C\uFF1B\u7559\u7A7A\u8868\u793A\u7981\u7528\u7B2C\u4E09\u65B9 API \u63A8\u9001\u3002</p>
          </div>
          
          <div id="telegramConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">Telegram \u914D\u7F6E</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label for="tgBotToken" class="block text-sm font-medium text-gray-700">Bot Token</label>
                <input type="text" id="tgBotToken" placeholder="\u4ECE @BotFather \u83B7\u53D6" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              </div>
              <div>
                <label for="tgChatId" class="block text-sm font-medium text-gray-700">Chat ID</label>
                <input type="text" id="tgChatId" placeholder="\u53EF\u4ECE @userinfobot \u83B7\u53D6" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              </div>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testTelegramBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>\u6D4B\u8BD5 Telegram \u901A\u77E5
              </button>
            </div>
          </div>
          
          <div id="notifyxConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">NotifyX \u914D\u7F6E</h4>
            <div class="mb-4">
              <label for="notifyxApiKey" class="block text-sm font-medium text-gray-700">API Key</label>
              <input type="text" id="notifyxApiKey" placeholder="\u4ECE NotifyX \u5E73\u53F0\u83B7\u53D6\u7684 API Key" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <p class="mt-1 text-sm text-gray-500">\u4ECE <a href="https://www.notifyx.cn/" target="_blank" class="text-indigo-600 hover:text-indigo-800">NotifyX\u5E73\u53F0</a> \u83B7\u53D6\u7684 API Key</p>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testNotifyXBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>\u6D4B\u8BD5 NotifyX \u901A\u77E5
              </button>
            </div>
          </div>

          <div id="webhookConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">Webhook \u901A\u77E5 \u914D\u7F6E</h4>
            <div class="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label for="webhookUrl" class="block text-sm font-medium text-gray-700">Webhook \u901A\u77E5 URL</label>
                <input type="url" id="webhookUrl" placeholder="https://your-webhook-endpoint.com/path" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">\u8BF7\u586B\u5199\u81EA\u5EFA\u670D\u52A1\u6216\u7B2C\u4E09\u65B9\u5E73\u53F0\u63D0\u4F9B\u7684 Webhook \u5730\u5740\uFF0C\u4F8B\u5982 <code>https://your-webhook-endpoint.com/path</code></p>
              </div>
              <div>
                <label for="webhookMethod" class="block text-sm font-medium text-gray-700">\u8BF7\u6C42\u65B9\u6CD5</label>
                <select id="webhookMethod" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                  <option value="POST">POST</option>
                  <option value="GET">GET</option>
                  <option value="PUT">PUT</option>
                </select>
              </div>
              <div>
                <label for="webhookHeaders" class="block text-sm font-medium text-gray-700">\u81EA\u5B9A\u4E49\u8BF7\u6C42\u5934 (JSON\u683C\u5F0F\uFF0C\u53EF\u9009)</label>
                <textarea id="webhookHeaders" rows="3" placeholder='{"Authorization": "Bearer your-token", "Content-Type": "application/json"}' class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
                <p class="mt-1 text-sm text-gray-500">JSON\u683C\u5F0F\u7684\u81EA\u5B9A\u4E49\u8BF7\u6C42\u5934\uFF0C\u7559\u7A7A\u4F7F\u7528\u9ED8\u8BA4</p>
              </div>
              <div>
                <label for="webhookTemplate" class="block text-sm font-medium text-gray-700">\u6D88\u606F\u6A21\u677F (JSON\u683C\u5F0F\uFF0C\u53EF\u9009)</label>
                <textarea id="webhookTemplate" rows="4" placeholder='{"title": "{{title}}", "content": "{{content}}", "timestamp": "{{timestamp}}"}' class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
                <p class="mt-1 text-sm text-gray-500">\u652F\u6301\u53D8\u91CF: {{title}}, {{content}}, {{timestamp}}\u3002\u7559\u7A7A\u4F7F\u7528\u9ED8\u8BA4\u683C\u5F0F</p>
              </div>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testWebhookBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>\u6D4B\u8BD5 Webhook \u901A\u77E5
              </button>
            </div>
          </div>

          <div id="wechatbotConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA \u914D\u7F6E</h4>
            <div class="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label for="wechatbotWebhook" class="block text-sm font-medium text-gray-700">\u673A\u5668\u4EBA Webhook URL</label>
                <input type="url" id="wechatbotWebhook" placeholder="https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=your-key" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">\u4ECE\u4F01\u4E1A\u5FAE\u4FE1\u7FA4\u804A\u4E2D\u6DFB\u52A0\u673A\u5668\u4EBA\u83B7\u53D6\u7684 Webhook URL</p>
              </div>
              <div>
                <label for="wechatbotMsgType" class="block text-sm font-medium text-gray-700">\u6D88\u606F\u7C7B\u578B</label>
                <select id="wechatbotMsgType" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                  <option value="text">\u6587\u672C\u6D88\u606F</option>
                  <option value="markdown">Markdown\u6D88\u606F</option>
                </select>
                <p class="mt-1 text-sm text-gray-500">\u9009\u62E9\u53D1\u9001\u7684\u6D88\u606F\u683C\u5F0F\u7C7B\u578B</p>
              </div>
              <div>
                <label for="wechatbotAtMobiles" class="block text-sm font-medium text-gray-700">@\u624B\u673A\u53F7 (\u53EF\u9009)</label>
                <input type="text" id="wechatbotAtMobiles" placeholder="13800138000,13900139000" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">\u9700\u8981@\u7684\u624B\u673A\u53F7\uFF0C\u591A\u4E2A\u7528\u9017\u53F7\u5206\u9694\uFF0C\u7559\u7A7A\u5219\u4E0D@\u4EFB\u4F55\u4EBA</p>
              </div>
              <div>
                <label for="wechatbotAtAll" class="block text-sm font-medium text-gray-700 mb-2">@\u6240\u6709\u4EBA</label>
                <label class="inline-flex items-center">
                  <input type="checkbox" id="wechatbotAtAll" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                  <span class="ml-2 text-sm text-gray-700">\u53D1\u9001\u6D88\u606F\u65F6@\u6240\u6709\u4EBA</span>
                </label>
              </div>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testWechatBotBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>\u6D4B\u8BD5 \u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA
              </button>
            </div>
          </div>

          <div id="emailConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">\u90AE\u4EF6\u901A\u77E5 \u914D\u7F6E</h4>
            <div class="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label for="resendApiKey" class="block text-sm font-medium text-gray-700">Resend API Key</label>
                <input type="text" id="resendApiKey" placeholder="re_xxxxxxxxxx" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">\u4ECE <a href="https://resend.com/api-keys" target="_blank" class="text-indigo-600 hover:text-indigo-800">Resend\u63A7\u5236\u53F0</a> \u83B7\u53D6\u7684 API Key</p>
              </div>
              <div>
                <label for="emailFrom" class="block text-sm font-medium text-gray-700">\u53D1\u4EF6\u4EBA\u90AE\u7BB1</label>
                <input type="email" id="emailFrom" placeholder="noreply@yourdomain.com" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">\u5FC5\u987B\u662F\u5DF2\u5728Resend\u9A8C\u8BC1\u7684\u57DF\u540D\u90AE\u7BB1</p>
              </div>
              <div>
                <label for="emailFromName" class="block text-sm font-medium text-gray-700">\u53D1\u4EF6\u4EBA\u540D\u79F0</label>
                <input type="text" id="emailFromName" placeholder="\u8BA2\u9605\u63D0\u9192\u7CFB\u7EDF" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">\u663E\u793A\u5728\u90AE\u4EF6\u4E2D\u7684\u53D1\u4EF6\u4EBA\u540D\u79F0</p>
              </div>
              <div>
                <label for="emailTo" class="block text-sm font-medium text-gray-700">\u6536\u4EF6\u4EBA\u90AE\u7BB1</label>
                <input type="email" id="emailTo" placeholder="user@example.com" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">\u63A5\u6536\u901A\u77E5\u90AE\u4EF6\u7684\u90AE\u7BB1\u5730\u5740</p>
              </div>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testEmailBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>\u6D4B\u8BD5 \u90AE\u4EF6\u901A\u77E5
              </button>
            </div>
          </div>

          <div id="barkConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">Bark \u914D\u7F6E</h4>
            <div class="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label for="barkServer" class="block text-sm font-medium text-gray-700">\u670D\u52A1\u5668\u5730\u5740</label>
                <input type="url" id="barkServer" placeholder="https://api.day.app" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">Bark \u670D\u52A1\u5668\u5730\u5740\uFF0C\u9ED8\u8BA4\u4E3A\u5B98\u65B9\u670D\u52A1\u5668\uFF0C\u4E5F\u53EF\u4EE5\u4F7F\u7528\u81EA\u5EFA\u670D\u52A1\u5668</p>
              </div>
              <div>
                <label for="barkDeviceKey" class="block text-sm font-medium text-gray-700">\u8BBE\u5907Key</label>
                <input type="text" id="barkDeviceKey" placeholder="\u4ECEBark\u5E94\u7528\u83B7\u53D6\u7684\u8BBE\u5907Key" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">\u4ECE <a href="https://apps.apple.com/cn/app/bark-customed-notifications/id1403753865" target="_blank" class="text-indigo-600 hover:text-indigo-800">Bark iOS \u5E94\u7528</a> \u4E2D\u83B7\u53D6\u7684\u8BBE\u5907Key</p>
              </div>
              <div>
                <label for="barkIsArchive" class="block text-sm font-medium text-gray-700 mb-2">\u4FDD\u5B58\u63A8\u9001</label>
                <label class="inline-flex items-center">
                  <input type="checkbox" id="barkIsArchive" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                  <span class="ml-2 text-sm text-gray-700">\u4FDD\u5B58\u63A8\u9001\u5230\u5386\u53F2\u8BB0\u5F55</span>
                </label>
                <p class="mt-1 text-sm text-gray-500">\u52FE\u9009\u540E\u63A8\u9001\u6D88\u606F\u4F1A\u4FDD\u5B58\u5230 Bark \u7684\u5386\u53F2\u8BB0\u5F55\u4E2D</p>
              </div>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testBarkBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>\u6D4B\u8BD5 Bark \u901A\u77E5
              </button>
            </div>
          </div>
        </div>

        <div class="flex justify-end">
          <button type="submit" class="btn-primary text-white px-6 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-save mr-2"></i>\u4FDD\u5B58\u914D\u7F6E
          </button>
        </div>
      </form>
    </div>
  </div>

  <script>
    function showToast(message, type = 'success', duration = 3000) {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'toast ' + type;
      
      const icon = type === 'success' ? 'check-circle' :
                   type === 'error' ? 'exclamation-circle' :
                   type === 'warning' ? 'exclamation-triangle' : 'info-circle';
      
      toast.innerHTML = '<div class="flex items-center"><i class="fas fa-' + icon + ' mr-2"></i><span>' + message + '</span></div>';
      
      container.appendChild(toast);
      setTimeout(() => toast.classList.add('show'), 100);
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
          if (container.contains(toast)) {
            container.removeChild(toast);
          }
        }, 300);
      }, duration);
    }

    async function loadConfig() {
      try {
        const response = await fetch('/api/config');
        const config = await response.json();

        document.getElementById('adminUsername').value = config.ADMIN_USERNAME || '';
        document.getElementById('tgBotToken').value = config.TG_BOT_TOKEN || '';
        document.getElementById('tgChatId').value = config.TG_CHAT_ID || '';
        document.getElementById('notifyxApiKey').value = config.NOTIFYX_API_KEY || '';
        document.getElementById('webhookUrl').value = config.WEBHOOK_URL || '';
        document.getElementById('webhookMethod').value = config.WEBHOOK_METHOD || 'POST';
        document.getElementById('webhookHeaders').value = config.WEBHOOK_HEADERS || '';
        document.getElementById('webhookTemplate').value = config.WEBHOOK_TEMPLATE || '';
        document.getElementById('wechatbotWebhook').value = config.WECHATBOT_WEBHOOK || '';
        document.getElementById('wechatbotMsgType').value = config.WECHATBOT_MSG_TYPE || 'text';
        document.getElementById('wechatbotAtMobiles').value = config.WECHATBOT_AT_MOBILES || '';
        document.getElementById('wechatbotAtAll').checked = config.WECHATBOT_AT_ALL === 'true';
        document.getElementById('resendApiKey').value = config.RESEND_API_KEY || '';
        document.getElementById('emailFrom').value = config.EMAIL_FROM || '';
        document.getElementById('emailFromName').value = config.EMAIL_FROM_NAME || '\u8BA2\u9605\u63D0\u9192\u7CFB\u7EDF';
        document.getElementById('emailTo').value = config.EMAIL_TO || '';
        document.getElementById('barkServer').value = config.BARK_SERVER || 'https://api.day.app';
        document.getElementById('barkDeviceKey').value = config.BARK_DEVICE_KEY || '';
        document.getElementById('barkIsArchive').checked = config.BARK_IS_ARCHIVE === 'true';
        document.getElementById('thirdPartyToken').value = config.THIRD_PARTY_API_TOKEN || '';
        const notificationHoursInput = document.getElementById('notificationHours');
        if (notificationHoursInput) {
          // \u5C06\u901A\u77E5\u5C0F\u65F6\u6570\u7EC4\u683C\u5F0F\u5316\u4E3A\u9017\u53F7\u5206\u9694\u7684\u5B57\u7B26\u4E32\uFF0C\u4FBF\u4E8E\u7BA1\u7406\u5458\u67E5\u770B\u4E0E\u7F16\u8F91
          const hours = Array.isArray(config.NOTIFICATION_HOURS) ? config.NOTIFICATION_HOURS : [];
          notificationHoursInput.value = hours.join(', ');
        }
        
        // \u52A0\u8F7D\u519C\u5386\u663E\u793A\u8BBE\u7F6E
        document.getElementById('showLunarGlobal').checked = config.SHOW_LUNAR === true;

        // \u52A8\u6001\u751F\u6210\u65F6\u533A\u9009\u9879\uFF0C\u5E76\u8BBE\u7F6E\u4FDD\u5B58\u7684\u503C
        generateTimezoneOptions(config.TIMEZONE || 'UTC');

        // \u5904\u7406\u591A\u9009\u901A\u77E5\u6E20\u9053
        const enabledNotifiers = config.ENABLED_NOTIFIERS || ['notifyx'];
        document.querySelectorAll('input[name="enabledNotifiers"]').forEach(checkbox => {
          checkbox.checked = enabledNotifiers.includes(checkbox.value);
        });

        toggleNotificationConfigs(enabledNotifiers);
      } catch (error) {
        console.error('\u52A0\u8F7D\u914D\u7F6E\u5931\u8D25:', error);
        showToast('\u52A0\u8F7D\u914D\u7F6E\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5', 'error');
      }
    }
    
    // \u52A8\u6001\u751F\u6210\u65F6\u533A\u9009\u9879
    function generateTimezoneOptions(selectedTimezone = 'UTC') {
      const timezoneSelect = document.getElementById('timezone');
      
      const timezones = [
        { value: 'UTC', name: '\u4E16\u754C\u6807\u51C6\u65F6\u95F4', offset: '+0' },
        { value: 'Asia/Shanghai', name: '\u4E2D\u56FD\u6807\u51C6\u65F6\u95F4', offset: '+8' },
        { value: 'Asia/Hong_Kong', name: '\u9999\u6E2F\u65F6\u95F4', offset: '+8' },
        { value: 'Asia/Taipei', name: '\u53F0\u5317\u65F6\u95F4', offset: '+8' },
        { value: 'Asia/Singapore', name: '\u65B0\u52A0\u5761\u65F6\u95F4', offset: '+8' },
        { value: 'Asia/Tokyo', name: '\u65E5\u672C\u65F6\u95F4', offset: '+9' },
        { value: 'Asia/Seoul', name: '\u97E9\u56FD\u65F6\u95F4', offset: '+9' },
        { value: 'America/New_York', name: '\u7F8E\u56FD\u4E1C\u90E8\u65F6\u95F4', offset: '-5' },
        { value: 'America/Chicago', name: '\u7F8E\u56FD\u4E2D\u90E8\u65F6\u95F4', offset: '-6' },
        { value: 'America/Denver', name: '\u7F8E\u56FD\u5C71\u5730\u65F6\u95F4', offset: '-7' },
        { value: 'America/Los_Angeles', name: '\u7F8E\u56FD\u592A\u5E73\u6D0B\u65F6\u95F4', offset: '-8' },
        { value: 'Europe/London', name: '\u82F1\u56FD\u65F6\u95F4', offset: '+0' },
        { value: 'Europe/Paris', name: '\u5DF4\u9ECE\u65F6\u95F4', offset: '+1' },
        { value: 'Europe/Berlin', name: '\u67CF\u6797\u65F6\u95F4', offset: '+1' },
        { value: 'Europe/Moscow', name: '\u83AB\u65AF\u79D1\u65F6\u95F4', offset: '+3' },
        { value: 'Australia/Sydney', name: '\u6089\u5C3C\u65F6\u95F4', offset: '+10' },
        { value: 'Australia/Melbourne', name: '\u58A8\u5C14\u672C\u65F6\u95F4', offset: '+10' },
        { value: 'Pacific/Auckland', name: '\u5965\u514B\u5170\u65F6\u95F4', offset: '+12' }
      ];
      
      // \u6E05\u7A7A\u73B0\u6709\u9009\u9879
      timezoneSelect.innerHTML = '';
      
      // \u6DFB\u52A0\u65B0\u9009\u9879
      timezones.forEach(tz => {
        const option = document.createElement('option');
        option.value = tz.value;
        option.textContent = tz.name + '\uFF08UTC' + tz.offset + '\uFF09';
        timezoneSelect.appendChild(option);
      });
      
      // \u8BBE\u7F6E\u9009\u4E2D\u7684\u65F6\u533A
      timezoneSelect.value = selectedTimezone;
    }
    
    function toggleNotificationConfigs(enabledNotifiers) {
      const telegramConfig = document.getElementById('telegramConfig');
      const notifyxConfig = document.getElementById('notifyxConfig');
      const webhookConfig = document.getElementById('webhookConfig');
      const wechatbotConfig = document.getElementById('wechatbotConfig');
      const emailConfig = document.getElementById('emailConfig');
      const barkConfig = document.getElementById('barkConfig');

      // \u91CD\u7F6E\u6240\u6709\u914D\u7F6E\u533A\u57DF
      [telegramConfig, notifyxConfig, webhookConfig, wechatbotConfig, emailConfig, barkConfig].forEach(config => {
        config.classList.remove('active', 'inactive');
        config.classList.add('inactive');
      });

      // \u6FC0\u6D3B\u9009\u4E2D\u7684\u914D\u7F6E\u533A\u57DF
      enabledNotifiers.forEach(type => {
        if (type === 'telegram') {
          telegramConfig.classList.remove('inactive');
          telegramConfig.classList.add('active');
        } else if (type === 'notifyx') {
          notifyxConfig.classList.remove('inactive');
          notifyxConfig.classList.add('active');
        } else if (type === 'webhook') {
          webhookConfig.classList.remove('inactive');
          webhookConfig.classList.add('active');
        } else if (type === 'wechatbot') {
          wechatbotConfig.classList.remove('inactive');
          wechatbotConfig.classList.add('active');
        } else if (type === 'email') {
          emailConfig.classList.remove('inactive');
          emailConfig.classList.add('active');
        } else if (type === 'bark') {
          barkConfig.classList.remove('inactive');
          barkConfig.classList.add('active');
        }
      });
    }

    document.querySelectorAll('input[name="enabledNotifiers"]').forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        const enabledNotifiers = Array.from(document.querySelectorAll('input[name="enabledNotifiers"]:checked'))
          .map(cb => cb.value);
        toggleNotificationConfigs(enabledNotifiers);
      });
    });
    
    document.getElementById('configForm').addEventListener('submit', async (e) => {
      e.preventDefault();

      const enabledNotifiers = Array.from(document.querySelectorAll('input[name="enabledNotifiers"]:checked'))
        .map(cb => cb.value);

      if (enabledNotifiers.length === 0) {
        showToast('\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u79CD\u901A\u77E5\u65B9\u5F0F', 'warning');
        return;
      }

      const config = {
        ADMIN_USERNAME: document.getElementById('adminUsername').value.trim(),
        TG_BOT_TOKEN: document.getElementById('tgBotToken').value.trim(),
        TG_CHAT_ID: document.getElementById('tgChatId').value.trim(),
        NOTIFYX_API_KEY: document.getElementById('notifyxApiKey').value.trim(),
        WEBHOOK_URL: document.getElementById('webhookUrl').value.trim(),
        WEBHOOK_METHOD: document.getElementById('webhookMethod').value,
        WEBHOOK_HEADERS: document.getElementById('webhookHeaders').value.trim(),
        WEBHOOK_TEMPLATE: document.getElementById('webhookTemplate').value.trim(),
        SHOW_LUNAR: document.getElementById('showLunarGlobal').checked,
        WECHATBOT_WEBHOOK: document.getElementById('wechatbotWebhook').value.trim(),
        WECHATBOT_MSG_TYPE: document.getElementById('wechatbotMsgType').value,
        WECHATBOT_AT_MOBILES: document.getElementById('wechatbotAtMobiles').value.trim(),
        WECHATBOT_AT_ALL: document.getElementById('wechatbotAtAll').checked.toString(),
        RESEND_API_KEY: document.getElementById('resendApiKey').value.trim(),
        EMAIL_FROM: document.getElementById('emailFrom').value.trim(),
        EMAIL_FROM_NAME: document.getElementById('emailFromName').value.trim(),
        EMAIL_TO: document.getElementById('emailTo').value.trim(),
        BARK_SERVER: document.getElementById('barkServer').value.trim() || 'https://api.day.app',
        BARK_DEVICE_KEY: document.getElementById('barkDeviceKey').value.trim(),
        BARK_IS_ARCHIVE: document.getElementById('barkIsArchive').checked.toString(),
        ENABLED_NOTIFIERS: enabledNotifiers,
        TIMEZONE: document.getElementById('timezone').value.trim(),
        THIRD_PARTY_API_TOKEN: document.getElementById('thirdPartyToken').value.trim(),
        // \u524D\u7AEF\u5148\u884C\u6574\u7406\u901A\u77E5\u5C0F\u65F6\u5217\u8868\uFF0C\u540E\u7AEF\u4ECD\u4F1A\u518D\u6B21\u6821\u9A8C
        NOTIFICATION_HOURS: (() => {
          const raw = document.getElementById('notificationHours').value.trim();
          if (!raw) {
            return [];
          }
          return raw
            .split(/[,\uFF0Cs]+/)
            .map(item => item.trim())
            .filter(item => item.length > 0);
        })()
      };

      const passwordField = document.getElementById('adminPassword');
      if (passwordField.value.trim()) {
        config.ADMIN_PASSWORD = passwordField.value.trim();
      }

      const submitButton = e.target.querySelector('button[type="submit"]');
      const originalContent = submitButton.innerHTML;
      submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>\u4FDD\u5B58\u4E2D...';
      submitButton.disabled = true;

      try {
        const response = await fetch('/api/config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(config)
        });

        const result = await response.json();

        if (result.success) {
          showToast('\u914D\u7F6E\u4FDD\u5B58\u6210\u529F', 'success');
          passwordField.value = '';
          
          // \u66F4\u65B0\u5168\u5C40\u65F6\u533A\u5E76\u91CD\u65B0\u663E\u793A\u65F6\u95F4
          globalTimezone = config.TIMEZONE;
          showSystemTime();
          
          // \u6807\u8BB0\u65F6\u533A\u5DF2\u66F4\u65B0\uFF0C\u4F9B\u5176\u4ED6\u9875\u9762\u68C0\u6D4B
          localStorage.setItem('timezoneUpdated', Date.now().toString());
          
          // \u5982\u679C\u5F53\u524D\u5728\u8BA2\u9605\u5217\u8868\u9875\u9762\uFF0C\u5219\u81EA\u52A8\u5237\u65B0\u9875\u9762\u4EE5\u66F4\u65B0\u65F6\u533A\u663E\u793A
          if (window.location.pathname === '/admin') {
            window.location.reload();
          }
        } else {
          showToast('\u914D\u7F6E\u4FDD\u5B58\u5931\u8D25: ' + (result.message || '\u672A\u77E5\u9519\u8BEF'), 'error');
        }
      } catch (error) {
        console.error('\u4FDD\u5B58\u914D\u7F6E\u5931\u8D25:', error);
        showToast('\u4FDD\u5B58\u914D\u7F6E\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5', 'error');
      } finally {
        submitButton.innerHTML = originalContent;
        submitButton.disabled = false;
      }
    });
    
    async function testNotification(type) {
      const buttonId = type === 'telegram' ? 'testTelegramBtn' :
                      type === 'notifyx' ? 'testNotifyXBtn' :
                      type === 'wechatbot' ? 'testWechatBotBtn' :
                      type === 'email' ? 'testEmailBtn' :
                      type === 'bark' ? 'testBarkBtn' : 'testWebhookBtn';
      const button = document.getElementById(buttonId);
      const originalContent = button.innerHTML;
      const serviceName = type === 'telegram' ? 'Telegram' :
                          type === 'notifyx' ? 'NotifyX' :
                          type === 'wechatbot' ? '\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA' :
                          type === 'email' ? '\u90AE\u4EF6\u901A\u77E5' :
                          type === 'bark' ? 'Bark' : 'Webhook \u901A\u77E5';

      button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>\u6D4B\u8BD5\u4E2D...';
      button.disabled = true;

      const config = {};
      if (type === 'telegram') {
        config.TG_BOT_TOKEN = document.getElementById('tgBotToken').value.trim();
        config.TG_CHAT_ID = document.getElementById('tgChatId').value.trim();

        if (!config.TG_BOT_TOKEN || !config.TG_CHAT_ID) {
          showToast('\u8BF7\u5148\u586B\u5199 Telegram Bot Token \u548C Chat ID', 'warning');
          button.innerHTML = originalContent;
          button.disabled = false;
          return;
        }
      } else if (type === 'notifyx') {
        config.NOTIFYX_API_KEY = document.getElementById('notifyxApiKey').value.trim();

        if (!config.NOTIFYX_API_KEY) {
          showToast('\u8BF7\u5148\u586B\u5199 NotifyX API Key', 'warning');
          button.innerHTML = originalContent;
          button.disabled = false;
          return;
        }
      } else if (type === 'webhook') {
        config.WEBHOOK_URL = document.getElementById('webhookUrl').value.trim();
        config.WEBHOOK_METHOD = document.getElementById('webhookMethod').value;
        config.WEBHOOK_HEADERS = document.getElementById('webhookHeaders').value.trim();
        config.WEBHOOK_TEMPLATE = document.getElementById('webhookTemplate').value.trim();

        if (!config.WEBHOOK_URL) {
          showToast('\u8BF7\u5148\u586B\u5199 Webhook \u901A\u77E5 URL', 'warning');
          button.innerHTML = originalContent;
          button.disabled = false;
          return;
        }
      } else if (type === 'wechatbot') {
        config.WECHATBOT_WEBHOOK = document.getElementById('wechatbotWebhook').value.trim();
        config.WECHATBOT_MSG_TYPE = document.getElementById('wechatbotMsgType').value;
        config.WECHATBOT_AT_MOBILES = document.getElementById('wechatbotAtMobiles').value.trim();
        config.WECHATBOT_AT_ALL = document.getElementById('wechatbotAtAll').checked.toString();

        if (!config.WECHATBOT_WEBHOOK) {
          showToast('\u8BF7\u5148\u586B\u5199\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA Webhook URL', 'warning');
          button.innerHTML = originalContent;
          button.disabled = false;
          return;
        }
      } else if (type === 'email') {
        config.RESEND_API_KEY = document.getElementById('resendApiKey').value.trim();
        config.EMAIL_FROM = document.getElementById('emailFrom').value.trim();
        config.EMAIL_FROM_NAME = document.getElementById('emailFromName').value.trim();
        config.EMAIL_TO = document.getElementById('emailTo').value.trim();

        if (!config.RESEND_API_KEY || !config.EMAIL_FROM || !config.EMAIL_TO) {
          showToast('\u8BF7\u5148\u586B\u5199 Resend API Key\u3001\u53D1\u4EF6\u4EBA\u90AE\u7BB1\u548C\u6536\u4EF6\u4EBA\u90AE\u7BB1', 'warning');
          button.innerHTML = originalContent;
          button.disabled = false;
          return;
        }
      } else if (type === 'bark') {
        config.BARK_SERVER = document.getElementById('barkServer').value.trim() || 'https://api.day.app';
        config.BARK_DEVICE_KEY = document.getElementById('barkDeviceKey').value.trim();
        config.BARK_IS_ARCHIVE = document.getElementById('barkIsArchive').checked.toString();

        if (!config.BARK_DEVICE_KEY) {
          showToast('\u8BF7\u5148\u586B\u5199 Bark \u8BBE\u5907Key', 'warning');
          button.innerHTML = originalContent;
          button.disabled = false;
          return;
        }
      }

      try {
        const response = await fetch('/api/test-notification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: type, ...config })
        });

        const result = await response.json();

        if (result.success) {
          showToast(serviceName + ' \u901A\u77E5\u6D4B\u8BD5\u6210\u529F\uFF01', 'success');
        } else {
          showToast(serviceName + ' \u901A\u77E5\u6D4B\u8BD5\u5931\u8D25: ' + (result.message || '\u672A\u77E5\u9519\u8BEF'), 'error');
        }
      } catch (error) {
        console.error('\u6D4B\u8BD5\u901A\u77E5\u5931\u8D25:', error);
        showToast('\u6D4B\u8BD5\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5', 'error');
      } finally {
        button.innerHTML = originalContent;
        button.disabled = false;
      }
    }
    
    document.getElementById('testTelegramBtn').addEventListener('click', () => {
      testNotification('telegram');
    });
    
    document.getElementById('testNotifyXBtn').addEventListener('click', () => {
      testNotification('notifyx');
    });

    document.getElementById('testWebhookBtn').addEventListener('click', () => {
      testNotification('webhook');
    });

    document.getElementById('testWechatBotBtn').addEventListener('click', () => {
      testNotification('wechatbot');
    });

    document.getElementById('testEmailBtn').addEventListener('click', () => {
      testNotification('email');
    });

    document.getElementById('testBarkBtn').addEventListener('click', () => {
      testNotification('bark');
    });

    document.getElementById('generateThirdPartyToken').addEventListener('click', () => {
      try {
        // \u751F\u6210 32 \u4F4D\u968F\u673A\u4EE4\u724C\uFF0C\u907F\u514D\u51FA\u73B0\u7279\u6B8A\u5B57\u7B26\uFF0C\u65B9\u4FBF\u5199\u5165 URL
        const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const buffer = new Uint8Array(32);
        window.crypto.getRandomValues(buffer);
        const token = Array.from(buffer).map(v => charset[v % charset.length]).join('');
        const input = document.getElementById('thirdPartyToken');
        input.value = token;
        input.dispatchEvent(new Event('input'));
        showToast('\u5DF2\u751F\u6210\u65B0\u7684\u7B2C\u4E09\u65B9 API \u4EE4\u724C\uFF0C\u8BF7\u4FDD\u5B58\u914D\u7F6E\u540E\u751F\u6548', 'info');
      } catch (error) {
        console.error('\u751F\u6210\u4EE4\u724C\u5931\u8D25:', error);
        showToast('\u751F\u6210\u4EE4\u724C\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u8F93\u5165', 'error');
      }
    });

    window.addEventListener('load', loadConfig);
    
    // \u5168\u5C40\u65F6\u533A\u914D\u7F6E
    let globalTimezone = 'UTC';
    
    // \u5B9E\u65F6\u663E\u793A\u7CFB\u7EDF\u65F6\u95F4\u548C\u65F6\u533A
    async function showSystemTime() {
      try {
        // \u83B7\u53D6\u540E\u53F0\u914D\u7F6E\u7684\u65F6\u533A
        const response = await fetch('/api/config');
        const config = await response.json();
        globalTimezone = config.TIMEZONE || 'UTC';
        
        // \u683C\u5F0F\u5316\u5F53\u524D\u65F6\u95F4
        function formatTime(dt, tz) {
          return dt.toLocaleString('zh-CN', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
        }
        function formatTimezoneDisplay(tz) {
          try {
            // \u4F7F\u7528\u66F4\u51C6\u786E\u7684\u65F6\u533A\u504F\u79FB\u8BA1\u7B97\u65B9\u6CD5
            const now = new Date();
            const dtf = new Intl.DateTimeFormat('en-US', {
              timeZone: tz,
              hour12: false,
              year: 'numeric', month: '2-digit', day: '2-digit',
              hour: '2-digit', minute: '2-digit', second: '2-digit'
            });
            const parts = dtf.formatToParts(now);
            const get = type => Number(parts.find(x => x.type === type).value);
            const target = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
            const utc = now.getTime();
            const offset = Math.round((target - utc) / (1000 * 60 * 60));
            
            // \u65F6\u533A\u4E2D\u6587\u540D\u79F0\u6620\u5C04
            const timezoneNames = {
              'UTC': '\u4E16\u754C\u6807\u51C6\u65F6\u95F4',
              'Asia/Shanghai': '\u4E2D\u56FD\u6807\u51C6\u65F6\u95F4',
              'Asia/Hong_Kong': '\u9999\u6E2F\u65F6\u95F4',
              'Asia/Taipei': '\u53F0\u5317\u65F6\u95F4',
              'Asia/Singapore': '\u65B0\u52A0\u5761\u65F6\u95F4',
              'Asia/Tokyo': '\u65E5\u672C\u65F6\u95F4',
              'Asia/Seoul': '\u97E9\u56FD\u65F6\u95F4',
              'America/New_York': '\u7F8E\u56FD\u4E1C\u90E8\u65F6\u95F4',
              'America/Los_Angeles': '\u7F8E\u56FD\u592A\u5E73\u6D0B\u65F6\u95F4',
              'America/Chicago': '\u7F8E\u56FD\u4E2D\u90E8\u65F6\u95F4',
              'America/Denver': '\u7F8E\u56FD\u5C71\u5730\u65F6\u95F4',
              'Europe/London': '\u82F1\u56FD\u65F6\u95F4',
              'Europe/Paris': '\u5DF4\u9ECE\u65F6\u95F4',
              'Europe/Berlin': '\u67CF\u6797\u65F6\u95F4',
              'Europe/Moscow': '\u83AB\u65AF\u79D1\u65F6\u95F4',
              'Australia/Sydney': '\u6089\u5C3C\u65F6\u95F4',
              'Australia/Melbourne': '\u58A8\u5C14\u672C\u65F6\u95F4',
              'Pacific/Auckland': '\u5965\u514B\u5170\u65F6\u95F4'
            };
            
            const offsetStr = offset >= 0 ? '+' + offset : offset;
            const timezoneName = timezoneNames[tz] || tz;
            return timezoneName + ' (UTC' + offsetStr + ')';
          } catch (error) {
            console.error('\u683C\u5F0F\u5316\u65F6\u533A\u663E\u793A\u5931\u8D25:', error);
            return tz;
          }
        }
        function update() {
          const now = new Date();
          const timeStr = formatTime(now, globalTimezone);
          const tzStr = formatTimezoneDisplay(globalTimezone);
          const el = document.getElementById('systemTimeDisplay');
          if (el) {
            el.textContent = timeStr + '  ' + tzStr;
          }
        }
        update();
        // \u6BCF\u79D2\u5237\u65B0
        setInterval(update, 1000);
        
        // \u5B9A\u671F\u68C0\u67E5\u65F6\u533A\u53D8\u5316\u5E76\u91CD\u65B0\u52A0\u8F7D\u8BA2\u9605\u5217\u8868\uFF08\u6BCF30\u79D2\u68C0\u67E5\u4E00\u6B21\uFF09
        setInterval(async () => {
          try {
            const response = await fetch('/api/config');
            const config = await response.json();
            const newTimezone = config.TIMEZONE || 'UTC';
            
            if (globalTimezone !== newTimezone) {
              globalTimezone = newTimezone;
              console.log('\u65F6\u533A\u5DF2\u66F4\u65B0\u4E3A:', globalTimezone);
              // \u91CD\u65B0\u52A0\u8F7D\u8BA2\u9605\u5217\u8868\u4EE5\u66F4\u65B0\u5929\u6570\u8BA1\u7B97
              loadSubscriptions();
            }
          } catch (error) {
            console.error('\u68C0\u67E5\u65F6\u533A\u66F4\u65B0\u5931\u8D25:', error);
          }
        }, 30000);
      } catch (e) {
        // \u51FA\u9519\u65F6\u663E\u793A\u672C\u5730\u65F6\u95F4
        const el = document.getElementById('systemTimeDisplay');
        if (el) {
          el.textContent = new Date().toLocaleString();
        }
      }
    }
    showSystemTime();
  <\/script>
</body>
</html>
`;
var CATEGORY_SEPARATOR_REGEX = /[\/,，\s]+/;
function dashboardPage() {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\u4EEA\u8868\u76D8 - SubsTracker</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
  <style>
    .btn-primary { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); transition: all 0.3s; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .stat-card{background:white;border-radius:12px;padding:1.5rem;box-shadow:0 2px 8px rgba(0,0,0,0.1);transition:transform 0.2s,box-shadow 0.2s}
    .stat-card:hover{transform:translateY(-4px);box-shadow:0 4px 16px rgba(0,0,0,0.15)}
    .stat-card-header{color:#6b7280;font-size:0.875rem;font-weight:500;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.5rem}
    .stat-card-value{font-size:2rem;font-weight:700;color:#1f2937;margin-bottom:0.25rem}
    .stat-card-subtitle{color:#9ca3af;font-size:0.875rem}
    .stat-card-trend{display:inline-flex;align-items:center;gap:0.25rem;font-size:0.875rem;margin-top:0.5rem;padding:0.25rem 0.5rem;border-radius:6px}
    .stat-card-trend.up{color:#10b981;background:#d1fae5}
    .stat-card-trend.down{color:#ef4444;background:#fee2e2}
    .stat-card-trend.flat{color:#6b7280;background:#f3f4f6}
    .list-item{display:flex;align-items:center;justify-content:space-between;padding:1rem;border-radius:8px;transition:background 0.2s}
    .list-item:hover{background:#f9fafb}
    .list-item:not(:last-child){border-bottom:1px solid #f3f4f6}
    .list-item-content{flex:1}
    .list-item-name{font-weight:600;color:#1f2937;margin-bottom:0.25rem}
    .list-item-meta{display:flex;align-items:center;gap:1rem;font-size:0.875rem;color:#6b7280;flex-wrap:wrap}
    .list-item-amount{font-size:1.125rem;font-weight:700;color:#10b981}
    .list-item-badge{display:inline-block;padding:0.25rem 0.75rem;border-radius:12px;font-size:0.75rem;font-weight:500;background:#e0e7ff;color:#4f46e5}
    .ranking-item{margin-bottom:1rem}
    .ranking-item-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem}
    .ranking-item-name{font-weight:600;color:#1f2937}
    .ranking-item-value{display:flex;align-items:center;gap:0.5rem;font-size:0.875rem}
    .ranking-item-amount{font-weight:700;color:#1f2937}
    .ranking-item-percentage{color:#10b981}
    .ranking-progress{width:100%;height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden}
    .ranking-progress-bar{height:100%;border-radius:4px;transition:width 0.6s ease}
    .ranking-progress-bar.color-1{background:linear-gradient(90deg,#6366f1,#8b5cf6)}
    .ranking-progress-bar.color-2{background:linear-gradient(90deg,#10b981,#059669)}
    .ranking-progress-bar.color-3{background:linear-gradient(90deg,#f59e0b,#d97706)}
    .ranking-progress-bar.color-4{background:linear-gradient(90deg,#ef4444,#dc2626)}
    .ranking-progress-bar.color-5{background:linear-gradient(90deg,#8b5cf6,#7c3aed)}
    .empty-state{text-align:center;padding:3rem 1rem;color:#9ca3af}
    .empty-state-icon{font-size:3rem;margin-bottom:1rem;opacity:0.5}
    .empty-state-text{font-size:0.875rem}
    .loading-skeleton{background:linear-gradient(90deg,#f3f4f6 25%,#e5e7eb 50%,#f3f4f6 75%);background-size:200% 100%;animation:loading 1.5s infinite;height:100px;border-radius:8px}
    @keyframes loading{0%{background-position:200% 0}100%{background-position:-200% 0}}
  </style>
</head>
<body class="bg-gray-50">
  <nav class="bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <i class="fas fa-calendar-check text-indigo-600 text-2xl mr-2"></i>
          <span class="font-bold text-xl text-gray-800">\u8BA2\u9605\u7BA1\u7406\u7CFB\u7EDF</span>
        </div>
        <div class="flex items-center space-x-4">
          <a href="/admin/dashboard" class="text-indigo-600 border-b-2 border-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-chart-line mr-1"></i>\u4EEA\u8868\u76D8
          </a>
          <a href="/admin" class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-list mr-1"></i>\u8BA2\u9605\u5217\u8868
          </a>
          <a href="/admin/config" class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-cog mr-1"></i>\u7CFB\u7EDF\u914D\u7F6E
          </a>
          <a href="/api/logout" class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-sign-out-alt mr-1"></i>\u9000\u51FA\u767B\u5F55
          </a>
        </div>
      </div>
    </div>
  </nav>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-800">\u{1F4CA} \u4EEA\u8868\u677F</h2>
      <p class="text-sm text-gray-500 mt-1">\u8BA2\u9605\u8D39\u7528\u548C\u6D3B\u52A8\u6982\u89C8\uFF08\u7EDF\u8BA1\u91D1\u989D\u5DF2\u6298\u5408\u4E3A CNY\uFF09</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6" id="statsGrid">
      <div class="loading-skeleton"></div>
      <div class="loading-skeleton"></div>
      <div class="loading-skeleton"></div>
    </div>

    <div class="bg-white rounded-lg shadow-md overflow-hidden mb-6">
      <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <i class="fas fa-calendar-check text-blue-500"></i>
          <h3 class="text-lg font-medium text-gray-900">\u6700\u8FD1\u652F\u4ED8</h3>
        </div>
        <span class="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full">\u8FC7\u53BB7\u5929</span>
      </div>
      <div class="p-6" id="recentPayments">
        <div class="loading-skeleton"></div>
      </div>
    </div>

    <div class="bg-white rounded-lg shadow-md overflow-hidden mb-6">
      <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <i class="fas fa-clock text-yellow-500"></i>
          <h3 class="text-lg font-medium text-gray-900">\u5373\u5C06\u7EED\u8D39</h3>
        </div>
        <span class="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full">\u672A\u67657\u5929</span>
      </div>
      <div class="p-6" id="upcomingRenewals">
        <div class="loading-skeleton"></div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i class="fas fa-chart-bar text-purple-500"></i>
            <h3 class="text-lg font-medium text-gray-900">\u6309\u7C7B\u578B\u652F\u51FA\u6392\u884C</h3>
          </div>
          <span class="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full">\u5E74\u5EA6\u7EDF\u8BA1 (\u6298\u5408CNY)</span>
        </div>
        <div class="p-6" id="expenseByType">
          <div class="loading-skeleton"></div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i class="fas fa-folder text-green-500"></i>
            <h3 class="text-lg font-medium text-gray-900">\u6309\u5206\u7C7B\u652F\u51FA\u7EDF\u8BA1</h3>
          </div>
          <span class="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full">\u5E74\u5EA6\u7EDF\u8BA1 (\u6298\u5408CNY)</span>
        </div>
        <div class="p-6" id="expenseByCategory">
          <div class="loading-skeleton"></div>
        </div>
      </div>
    </div>
  </div>

  <script>
    // \u5B9A\u4E49\u8D27\u5E01\u7B26\u53F7\u6620\u5C04
    const currencySymbols = {
      'CNY': '\xA5', 'USD': '$', 'HKD': 'HK$', 'TWD': 'NT$', 
      'JPY': '\xA5', 'EUR': '\u20AC', 'GBP': '\xA3', 'KRW': '\u20A9'
    };
    function getSymbol(currency) {
      return currencySymbols[currency] || '\xA5';
    }

    async function loadDashboardData(){
      try {
        const r=await fetch('/api/dashboard/stats');
        const d=await r.json();
        if(!d.success) throw new Error(d.message||'\u52A0\u8F7D\u5931\u8D25');
        
        const data=d.data;
        document.getElementById('statsGrid').innerHTML=\`
          <div class="stat-card">
            <div class="stat-card-header">\u6708\u5EA6\u652F\u51FA (CNY)</div>
            <div class="stat-card-value">\xA5\${data.monthlyExpense.amount.toFixed(2)}</div>
            <div class="stat-card-subtitle">\u672C\u6708\u6298\u5408\u652F\u51FA</div>
            <div class="stat-card-trend \${data.monthlyExpense.trendDirection}">
              <i class="fas fa-arrow-\${data.monthlyExpense.trendDirection==='up'?'up':data.monthlyExpense.trendDirection==='down'?'down':'right'}"></i>
              \${data.monthlyExpense.trend}%
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-card-header">\u5E74\u5EA6\u652F\u51FA (CNY)</div>
            <div class="stat-card-value">\xA5\${data.yearlyExpense.amount.toFixed(2)}</div>
            <div class="stat-card-subtitle">\u6708\u5747\u652F\u51FA: \xA5\${data.yearlyExpense.monthlyAverage.toFixed(2)}</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-header">\u6D3B\u8DC3\u8BA2\u9605</div>
            <div class="stat-card-value">\${data.activeSubscriptions.active}</div>
            <div class="stat-card-subtitle">\u603B\u8BA2\u9605\u6570: \${data.activeSubscriptions.total}</div>
            \${data.activeSubscriptions.expiringSoon>0?\`<div class="stat-card-trend down"><i class="fas fa-exclamation-circle"></i>\${data.activeSubscriptions.expiringSoon} \u5373\u5C06\u5230\u671F</div>\`:''}
          </div>
        \`;
        
        const rp=document.getElementById('recentPayments');
        rp.innerHTML=data.recentPayments.length===0?'<div class="empty-state"><div class="empty-state-icon">\u{1F4ED}</div><div class="empty-state-text">\u8FC7\u53BB7\u5929\u5185\u6CA1\u6709\u652F\u4ED8\u8BB0\u5F55</div></div>':
        data.recentPayments.map(s=>\`
          <div class="list-item">
            <div class="list-item-content">
              <div class="list-item-name">\${s.name}</div>
              <div class="list-item-meta">
                <span><i class="fas fa-calendar"></i> \${new Date(s.paymentDate).toLocaleDateString('zh-CN')}</span>
                \${s.customType?\`<span class="list-item-badge">\${s.customType}</span>\`:''}
              </div>
            </div>
            <div class="list-item-amount">\${getSymbol(s.currency)}\${(s.amount||0).toFixed(2)}</div>
          </div>
        \`).join('');
        
        const ur=document.getElementById('upcomingRenewals');
        ur.innerHTML=data.upcomingRenewals.length===0?'<div class="empty-state"><div class="empty-state-icon">\u2705</div><div class="empty-state-text">\u672A\u67657\u5929\u5185\u6CA1\u6709\u5373\u5C06\u7EED\u8D39\u7684\u8BA2\u9605</div></div>':
        data.upcomingRenewals.map(s=>\`
          <div class="list-item">
            <div class="list-item-content">
              <div class="list-item-name">\${s.name}</div>
              <div class="list-item-meta">
                <span><i class="fas fa-clock"></i> \${new Date(s.renewalDate).toLocaleDateString('zh-CN')}</span>
                <span style="color:#f59e0b;font-weight:600">\${s.daysUntilRenewal} \u5929\u540E</span>
                \${s.customType?\`<span class="list-item-badge">\${s.customType}</span>\`:''}
              </div>
            </div>
            <div class="list-item-amount">\${getSymbol(s.currency)}\${(s.amount||0).toFixed(2)}</div>
          </div>
        \`).join('');
        
        // \u652F\u51FA\u6392\u884C\u4ECD\u7136\u663E\u793A CNY
        const et=document.getElementById('expenseByType');
        et.innerHTML=data.expenseByType.length===0?'<div class="empty-state"><div class="empty-state-icon">\u{1F4CA}</div><div class="empty-state-text">\u6682\u65E0\u652F\u51FA\u6570\u636E</div></div>':
        data.expenseByType.map((item,i)=>\`
          <div class="ranking-item">
            <div class="ranking-item-header">
              <div class="ranking-item-name">\${item.type}</div>
              <div class="ranking-item-value">
                <span class="ranking-item-amount">\xA5\${item.amount.toFixed(2)}</span>
                <span class="ranking-item-percentage">\${item.percentage}%</span>
              </div>
            </div>
            <div class="ranking-progress">
              <div class="ranking-progress-bar color-\${(i%5)+1}" style="width:\${item.percentage}%"></div>
            </div>
          </div>
        \`).join('');
        
        const ec=document.getElementById('expenseByCategory');
        ec.innerHTML=data.expenseByCategory.length===0?'<div class="empty-state"><div class="empty-state-icon">\u{1F4C2}</div><div class="empty-state-text">\u6682\u65E0\u652F\u51FA\u6570\u636E</div></div>':
        data.expenseByCategory.map((item,i)=>\`
          <div class="ranking-item">
            <div class="ranking-item-header">
              <div class="ranking-item-name">\${item.category}</div>
              <div class="ranking-item-value">
                <span class="ranking-item-amount">\xA5\${item.amount.toFixed(2)}</span>
                <span class="ranking-item-percentage">\${item.percentage}%</span>
              </div>
            </div>
            <div class="ranking-progress">
              <div class="ranking-progress-bar color-\${(i%5)+1}" style="width:\${item.percentage}%"></div>
            </div>
          </div>
        \`).join('');
      } catch(e){
        console.error('\u52A0\u8F7D\u4EEA\u8868\u76D8\u6570\u636E\u5931\u8D25:',e);
        document.getElementById('statsGrid').innerHTML='<div class="empty-state"><div class="empty-state-icon">\u274C</div><div class="empty-state-text">\u52A0\u8F7D\u5931\u8D25:'+e.message+'</div></div>';
      }
    }
    loadDashboardData();
    setInterval(loadDashboardData, 60000);
  <\/script>
</body>
</html>`;
}
__name(dashboardPage, "dashboardPage");
function extractTagsFromSubscriptions(subscriptions = []) {
  const tagSet = /* @__PURE__ */ new Set();
  (subscriptions || []).forEach((sub) => {
    if (!sub || typeof sub !== "object") {
      return;
    }
    if (Array.isArray(sub.tags)) {
      sub.tags.forEach((tag) => {
        if (typeof tag === "string" && tag.trim().length > 0) {
          tagSet.add(tag.trim());
        }
      });
    }
    if (typeof sub.category === "string") {
      sub.category.split(CATEGORY_SEPARATOR_REGEX).map((tag) => tag.trim()).filter((tag) => tag.length > 0).forEach((tag) => tagSet.add(tag));
    }
    if (typeof sub.customType === "string" && sub.customType.trim().length > 0) {
      tagSet.add(sub.customType.trim());
    }
  });
  return Array.from(tagSet);
}
__name(extractTagsFromSubscriptions, "extractTagsFromSubscriptions");
var admin = {
  async handleRequest(request, env, ctx) {
    try {
      const url = new URL(request.url);
      const pathname = url.pathname;
      console.log("[\u7BA1\u7406\u9875\u9762] \u8BBF\u95EE\u8DEF\u5F84:", pathname);
      const token = getCookieValue(request.headers.get("Cookie"), "token");
      console.log("[\u7BA1\u7406\u9875\u9762] Token\u5B58\u5728:", !!token);
      const config = await getConfig(env);
      const user = token ? await verifyJWT(token, config.JWT_SECRET) : null;
      console.log("[\u7BA1\u7406\u9875\u9762] \u7528\u6237\u9A8C\u8BC1\u7ED3\u679C:", !!user);
      if (!user) {
        console.log("[\u7BA1\u7406\u9875\u9762] \u7528\u6237\u672A\u767B\u5F55\uFF0C\u91CD\u5B9A\u5411\u5230\u767B\u5F55\u9875\u9762");
        return new Response("", {
          status: 302,
          headers: { "Location": "/" }
        });
      }
      if (pathname === "/admin/config") {
        return new Response(configPage, {
          headers: { "Content-Type": "text/html; charset=utf-8" }
        });
      }
      if (pathname === "/admin/dashboard") {
        return new Response(dashboardPage(), {
          headers: { "Content-Type": "text/html; charset=utf-8" }
        });
      }
      return new Response(adminPage, {
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    } catch (error) {
      console.error("[\u7BA1\u7406\u9875\u9762] \u5904\u7406\u8BF7\u6C42\u65F6\u51FA\u9519:", error);
      return new Response("\u670D\u52A1\u5668\u5185\u90E8\u9519\u8BEF", {
        status: 500,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  }
};
var api = {
  async handleRequest(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.slice(4);
    const method = request.method;
    const config = await getConfig(env);
    if (path === "/login" && method === "POST") {
      const body = await request.json();
      if (body.username === config.ADMIN_USERNAME && body.password === config.ADMIN_PASSWORD) {
        const token2 = await generateJWT(body.username, config.JWT_SECRET);
        return new Response(
          JSON.stringify({ success: true }),
          {
            headers: {
              "Content-Type": "application/json",
              "Set-Cookie": "token=" + token2 + "; HttpOnly; Path=/; SameSite=Strict; Max-Age=86400"
            }
          }
        );
      } else {
        return new Response(
          JSON.stringify({ success: false, message: "\u7528\u6237\u540D\u6216\u5BC6\u7801\u9519\u8BEF" }),
          { headers: { "Content-Type": "application/json" } }
        );
      }
    }
    if (path === "/logout" && (method === "GET" || method === "POST")) {
      return new Response("", {
        status: 302,
        headers: {
          "Location": "/",
          "Set-Cookie": "token=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0"
        }
      });
    }
    const token = getCookieValue(request.headers.get("Cookie"), "token");
    const user = token ? await verifyJWT(token, config.JWT_SECRET) : null;
    if (!user && path !== "/login") {
      return new Response(
        JSON.stringify({ success: false, message: "\u672A\u6388\u6743\u8BBF\u95EE" }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      );
    }
    if (path === "/config") {
      if (method === "GET") {
        const { JWT_SECRET, ADMIN_PASSWORD, ...safeConfig } = config;
        return new Response(
          JSON.stringify(safeConfig),
          { headers: { "Content-Type": "application/json" } }
        );
      }
      if (method === "POST") {
        try {
          const newConfig = await request.json();
          const updatedConfig = {
            ...config,
            ADMIN_USERNAME: newConfig.ADMIN_USERNAME || config.ADMIN_USERNAME,
            TG_BOT_TOKEN: newConfig.TG_BOT_TOKEN || "",
            TG_CHAT_ID: newConfig.TG_CHAT_ID || "",
            NOTIFYX_API_KEY: newConfig.NOTIFYX_API_KEY || "",
            WEBHOOK_URL: newConfig.WEBHOOK_URL || "",
            WEBHOOK_METHOD: newConfig.WEBHOOK_METHOD || "POST",
            WEBHOOK_HEADERS: newConfig.WEBHOOK_HEADERS || "",
            WEBHOOK_TEMPLATE: newConfig.WEBHOOK_TEMPLATE || "",
            SHOW_LUNAR: newConfig.SHOW_LUNAR === true,
            WECHATBOT_WEBHOOK: newConfig.WECHATBOT_WEBHOOK || "",
            WECHATBOT_MSG_TYPE: newConfig.WECHATBOT_MSG_TYPE || "text",
            WECHATBOT_AT_MOBILES: newConfig.WECHATBOT_AT_MOBILES || "",
            WECHATBOT_AT_ALL: newConfig.WECHATBOT_AT_ALL || "false",
            RESEND_API_KEY: newConfig.RESEND_API_KEY || "",
            EMAIL_FROM: newConfig.EMAIL_FROM || "",
            EMAIL_FROM_NAME: newConfig.EMAIL_FROM_NAME || "",
            EMAIL_TO: newConfig.EMAIL_TO || "",
            BARK_DEVICE_KEY: newConfig.BARK_DEVICE_KEY || "",
            BARK_SERVER: newConfig.BARK_SERVER || "https://api.day.app",
            BARK_IS_ARCHIVE: newConfig.BARK_IS_ARCHIVE || "false",
            ENABLED_NOTIFIERS: newConfig.ENABLED_NOTIFIERS || ["notifyx"],
            TIMEZONE: newConfig.TIMEZONE || config.TIMEZONE || "UTC",
            THIRD_PARTY_API_TOKEN: newConfig.THIRD_PARTY_API_TOKEN || ""
          };
          const rawNotificationHours = Array.isArray(newConfig.NOTIFICATION_HOURS) ? newConfig.NOTIFICATION_HOURS : typeof newConfig.NOTIFICATION_HOURS === "string" ? newConfig.NOTIFICATION_HOURS.split(",") : [];
          const sanitizedNotificationHours = rawNotificationHours.map((value) => String(value).trim()).filter((value) => value.length > 0).map((value) => {
            const upperValue = value.toUpperCase();
            if (upperValue === "*" || upperValue === "ALL") {
              return "*";
            }
            const numeric = Number(upperValue);
            if (!isNaN(numeric)) {
              return String(Math.max(0, Math.min(23, Math.floor(numeric)))).padStart(2, "0");
            }
            return upperValue;
          });
          updatedConfig.NOTIFICATION_HOURS = sanitizedNotificationHours;
          if (newConfig.ADMIN_PASSWORD) {
            updatedConfig.ADMIN_PASSWORD = newConfig.ADMIN_PASSWORD;
          }
          if (!updatedConfig.JWT_SECRET || updatedConfig.JWT_SECRET === "your-secret-key") {
            updatedConfig.JWT_SECRET = generateRandomSecret();
            console.log("[\u5B89\u5168] \u751F\u6210\u65B0\u7684JWT\u5BC6\u94A5");
          }
          await env.SUBSCRIPTIONS_KV.put("config", JSON.stringify(updatedConfig));
          return new Response(
            JSON.stringify({ success: true }),
            { headers: { "Content-Type": "application/json" } }
          );
        } catch (error) {
          console.error("\u914D\u7F6E\u4FDD\u5B58\u9519\u8BEF:", error);
          return new Response(
            JSON.stringify({ success: false, message: "\u66F4\u65B0\u914D\u7F6E\u5931\u8D25: " + error.message }),
            { status: 400, headers: { "Content-Type": "application/json" } }
          );
        }
      }
    }
    if (path === "/dashboard/stats" && method === "GET") {
      try {
        const subscriptions = await getAllSubscriptions(env);
        const timezone = config?.TIMEZONE || "UTC";
        const monthlyExpense = calculateMonthlyExpense(subscriptions, timezone);
        const yearlyExpense = calculateYearlyExpense(subscriptions, timezone);
        const recentPayments = getRecentPayments(subscriptions, timezone);
        const upcomingRenewals = getUpcomingRenewals(subscriptions, timezone);
        const expenseByType = getExpenseByType(subscriptions, timezone);
        const expenseByCategory = getExpenseByCategory(subscriptions, timezone);
        const activeSubscriptions = subscriptions.filter((s) => s.isActive);
        const now = getCurrentTimeInTimezone(timezone);
        const sevenDaysLater = new Date(now.getTime() + 7 * MS_PER_DAY);
        const expiringSoon = activeSubscriptions.filter((s) => {
          const expiryDate = new Date(s.expiryDate);
          return expiryDate >= now && expiryDate <= sevenDaysLater;
        }).length;
        return new Response(
          JSON.stringify({
            success: true,
            data: {
              monthlyExpense,
              yearlyExpense,
              activeSubscriptions: {
                active: activeSubscriptions.length,
                total: subscriptions.length,
                expiringSoon
              },
              recentPayments,
              upcomingRenewals,
              expenseByType,
              expenseByCategory
            }
          }),
          { headers: { "Content-Type": "application/json" } }
        );
      } catch (error) {
        console.error("\u83B7\u53D6\u4EEA\u8868\u76D8\u7EDF\u8BA1\u5931\u8D25:", error);
        return new Response(
          JSON.stringify({ success: false, message: "\u83B7\u53D6\u7EDF\u8BA1\u6570\u636E\u5931\u8D25: " + error.message }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      }
    }
    if (path === "/test-notification" && method === "POST") {
      try {
        const body = await request.json();
        let success = false;
        let message = "";
        if (body.type === "telegram") {
          const testConfig = {
            ...config,
            TG_BOT_TOKEN: body.TG_BOT_TOKEN,
            TG_CHAT_ID: body.TG_CHAT_ID
          };
          const content = "*\u6D4B\u8BD5\u901A\u77E5*\n\n\u8FD9\u662F\u4E00\u6761\u6D4B\u8BD5\u901A\u77E5\uFF0C\u7528\u4E8E\u9A8C\u8BC1Telegram\u901A\u77E5\u529F\u80FD\u662F\u5426\u6B63\u5E38\u5DE5\u4F5C\u3002\n\n\u53D1\u9001\u65F6\u95F4: " + formatBeijingTime();
          success = await sendTelegramNotification(content, testConfig);
          message = success ? "Telegram\u901A\u77E5\u53D1\u9001\u6210\u529F" : "Telegram\u901A\u77E5\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u914D\u7F6E";
        } else if (body.type === "notifyx") {
          const testConfig = {
            ...config,
            NOTIFYX_API_KEY: body.NOTIFYX_API_KEY
          };
          const title = "\u6D4B\u8BD5\u901A\u77E5";
          const content = "## \u8FD9\u662F\u4E00\u6761\u6D4B\u8BD5\u901A\u77E5\n\n\u7528\u4E8E\u9A8C\u8BC1NotifyX\u901A\u77E5\u529F\u80FD\u662F\u5426\u6B63\u5E38\u5DE5\u4F5C\u3002\n\n\u53D1\u9001\u65F6\u95F4: " + formatBeijingTime();
          const description = "\u6D4B\u8BD5NotifyX\u901A\u77E5\u529F\u80FD";
          success = await sendNotifyXNotification(title, content, description, testConfig);
          message = success ? "NotifyX\u901A\u77E5\u53D1\u9001\u6210\u529F" : "NotifyX\u901A\u77E5\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u914D\u7F6E";
        } else if (body.type === "webhook") {
          const testConfig = {
            ...config,
            WEBHOOK_URL: body.WEBHOOK_URL,
            WEBHOOK_METHOD: body.WEBHOOK_METHOD,
            WEBHOOK_HEADERS: body.WEBHOOK_HEADERS,
            WEBHOOK_TEMPLATE: body.WEBHOOK_TEMPLATE
          };
          const title = "\u6D4B\u8BD5\u901A\u77E5";
          const content = "\u8FD9\u662F\u4E00\u6761\u6D4B\u8BD5\u901A\u77E5\uFF0C\u7528\u4E8E\u9A8C\u8BC1Webhook \u901A\u77E5\u529F\u80FD\u662F\u5426\u6B63\u5E38\u5DE5\u4F5C\u3002\n\n\u53D1\u9001\u65F6\u95F4: " + formatBeijingTime();
          success = await sendWebhookNotification(title, content, testConfig);
          message = success ? "Webhook \u901A\u77E5\u53D1\u9001\u6210\u529F" : "Webhook \u901A\u77E5\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u914D\u7F6E";
        } else if (body.type === "wechatbot") {
          const testConfig = {
            ...config,
            WECHATBOT_WEBHOOK: body.WECHATBOT_WEBHOOK,
            WECHATBOT_MSG_TYPE: body.WECHATBOT_MSG_TYPE,
            WECHATBOT_AT_MOBILES: body.WECHATBOT_AT_MOBILES,
            WECHATBOT_AT_ALL: body.WECHATBOT_AT_ALL
          };
          const title = "\u6D4B\u8BD5\u901A\u77E5";
          const content = "\u8FD9\u662F\u4E00\u6761\u6D4B\u8BD5\u901A\u77E5\uFF0C\u7528\u4E8E\u9A8C\u8BC1\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA\u529F\u80FD\u662F\u5426\u6B63\u5E38\u5DE5\u4F5C\u3002\n\n\u53D1\u9001\u65F6\u95F4: " + formatBeijingTime();
          success = await sendWechatBotNotification(title, content, testConfig);
          message = success ? "\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA\u901A\u77E5\u53D1\u9001\u6210\u529F" : "\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA\u901A\u77E5\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u914D\u7F6E";
        } else if (body.type === "email") {
          const testConfig = {
            ...config,
            RESEND_API_KEY: body.RESEND_API_KEY,
            EMAIL_FROM: body.EMAIL_FROM,
            EMAIL_FROM_NAME: body.EMAIL_FROM_NAME,
            EMAIL_TO: body.EMAIL_TO
          };
          const title = "\u6D4B\u8BD5\u901A\u77E5";
          const content = "\u8FD9\u662F\u4E00\u6761\u6D4B\u8BD5\u901A\u77E5\uFF0C\u7528\u4E8E\u9A8C\u8BC1\u90AE\u4EF6\u901A\u77E5\u529F\u80FD\u662F\u5426\u6B63\u5E38\u5DE5\u4F5C\u3002\n\n\u53D1\u9001\u65F6\u95F4: " + formatBeijingTime();
          success = await sendEmailNotification(title, content, testConfig);
          message = success ? "\u90AE\u4EF6\u901A\u77E5\u53D1\u9001\u6210\u529F" : "\u90AE\u4EF6\u901A\u77E5\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u914D\u7F6E";
        } else if (body.type === "bark") {
          const testConfig = {
            ...config,
            BARK_SERVER: body.BARK_SERVER,
            BARK_DEVICE_KEY: body.BARK_DEVICE_KEY,
            BARK_IS_ARCHIVE: body.BARK_IS_ARCHIVE
          };
          const title = "\u6D4B\u8BD5\u901A\u77E5";
          const content = "\u8FD9\u662F\u4E00\u6761\u6D4B\u8BD5\u901A\u77E5\uFF0C\u7528\u4E8E\u9A8C\u8BC1Bark\u901A\u77E5\u529F\u80FD\u662F\u5426\u6B63\u5E38\u5DE5\u4F5C\u3002\n\n\u53D1\u9001\u65F6\u95F4: " + formatBeijingTime();
          success = await sendBarkNotification(title, content, testConfig);
          message = success ? "Bark\u901A\u77E5\u53D1\u9001\u6210\u529F" : "Bark\u901A\u77E5\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u914D\u7F6E";
        }
        return new Response(
          JSON.stringify({ success, message }),
          { headers: { "Content-Type": "application/json" } }
        );
      } catch (error) {
        console.error("\u6D4B\u8BD5\u901A\u77E5\u5931\u8D25:", error);
        return new Response(
          JSON.stringify({ success: false, message: "\u6D4B\u8BD5\u901A\u77E5\u5931\u8D25: " + error.message }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      }
    }
    if (path === "/subscriptions") {
      if (method === "GET") {
        const subscriptions = await getAllSubscriptions(env);
        return new Response(
          JSON.stringify(subscriptions),
          { headers: { "Content-Type": "application/json" } }
        );
      }
      if (method === "POST") {
        const subscription = await request.json();
        const result = await createSubscription(subscription, env);
        return new Response(
          JSON.stringify(result),
          {
            status: result.success ? 201 : 400,
            headers: { "Content-Type": "application/json" }
          }
        );
      }
    }
    if (path.startsWith("/subscriptions/")) {
      const parts = path.split("/");
      const id = parts[2];
      if (parts[3] === "toggle-status" && method === "POST") {
        const body = await request.json();
        const result = await toggleSubscriptionStatus(id, body.isActive, env);
        return new Response(
          JSON.stringify(result),
          {
            status: result.success ? 200 : 400,
            headers: { "Content-Type": "application/json" }
          }
        );
      }
      if (parts[3] === "test-notify" && method === "POST") {
        const result = await testSingleSubscriptionNotification(id, env);
        return new Response(JSON.stringify(result), { status: result.success ? 200 : 500, headers: { "Content-Type": "application/json" } });
      }
      if (parts[3] === "renew" && method === "POST") {
        let options = {};
        try {
          const body = await request.json();
          options = body || {};
        } catch (e) {
        }
        const result = await manualRenewSubscription(id, env, options);
        return new Response(JSON.stringify(result), { status: result.success ? 200 : 400, headers: { "Content-Type": "application/json" } });
      }
      if (parts[3] === "payments" && method === "GET") {
        const subscription = await getSubscription(id, env);
        if (!subscription) {
          return new Response(JSON.stringify({ success: false, message: "\u8BA2\u9605\u4E0D\u5B58\u5728" }), { status: 404, headers: { "Content-Type": "application/json" } });
        }
        return new Response(JSON.stringify({ success: true, payments: subscription.paymentHistory || [] }), { headers: { "Content-Type": "application/json" } });
      }
      if (parts[3] === "payments" && parts[4] && method === "DELETE") {
        const paymentId = parts[4];
        const result = await deletePaymentRecord(id, paymentId, env);
        return new Response(JSON.stringify(result), { status: result.success ? 200 : 400, headers: { "Content-Type": "application/json" } });
      }
      if (parts[3] === "payments" && parts[4] && method === "PUT") {
        const paymentId = parts[4];
        const paymentData = await request.json();
        const result = await updatePaymentRecord(id, paymentId, paymentData, env);
        return new Response(JSON.stringify(result), { status: result.success ? 200 : 400, headers: { "Content-Type": "application/json" } });
      }
      if (method === "GET") {
        const subscription = await getSubscription(id, env);
        return new Response(
          JSON.stringify(subscription),
          { headers: { "Content-Type": "application/json" } }
        );
      }
      if (method === "PUT") {
        const subscription = await request.json();
        const result = await updateSubscription(id, subscription, env);
        return new Response(
          JSON.stringify(result),
          {
            status: result.success ? 200 : 400,
            headers: { "Content-Type": "application/json" }
          }
        );
      }
      if (method === "DELETE") {
        const result = await deleteSubscription(id, env);
        return new Response(
          JSON.stringify(result),
          {
            status: result.success ? 200 : 400,
            headers: { "Content-Type": "application/json" }
          }
        );
      }
    }
    if (path.startsWith("/notify/")) {
      const pathSegments = path.split("/");
      const tokenFromPath = pathSegments[2] || "";
      const tokenFromHeader = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").trim();
      const tokenFromQuery = url.searchParams.get("token") || "";
      const providedToken = tokenFromPath || tokenFromHeader || tokenFromQuery;
      const expectedToken = config.THIRD_PARTY_API_TOKEN || "";
      if (!expectedToken) {
        return new Response(
          JSON.stringify({ message: "\u7B2C\u4E09\u65B9 API \u5DF2\u7981\u7528\uFF0C\u8BF7\u5728\u540E\u53F0\u914D\u7F6E\u8BBF\u95EE\u4EE4\u724C\u540E\u4F7F\u7528" }),
          { status: 403, headers: { "Content-Type": "application/json" } }
        );
      }
      if (!providedToken || providedToken !== expectedToken) {
        return new Response(
          JSON.stringify({ message: "\u8BBF\u95EE\u672A\u6388\u6743\uFF0C\u4EE4\u724C\u65E0\u6548\u6216\u7F3A\u5931" }),
          { status: 401, headers: { "Content-Type": "application/json" } }
        );
      }
      if (method === "POST") {
        try {
          const body = await request.json();
          const title = body.title || "\u7B2C\u4E09\u65B9\u901A\u77E5";
          const content = body.content || "";
          if (!content) {
            return new Response(
              JSON.stringify({ message: "\u7F3A\u5C11\u5FC5\u586B\u53C2\u6570 content" }),
              { status: 400, headers: { "Content-Type": "application/json" } }
            );
          }
          const config2 = await getConfig(env);
          const bodyTagsRaw = Array.isArray(body.tags) ? body.tags : typeof body.tags === "string" ? body.tags.split(/[,，\s]+/) : [];
          const bodyTags = Array.isArray(bodyTagsRaw) ? bodyTagsRaw.filter((tag) => typeof tag === "string" && tag.trim().length > 0).map((tag) => tag.trim()) : [];
          await sendNotificationToAllChannels(title, content, config2, "[\u7B2C\u4E09\u65B9API]", {
            metadata: { tags: bodyTags }
          });
          return new Response(
            JSON.stringify({
              message: "\u53D1\u9001\u6210\u529F",
              response: {
                errcode: 0,
                errmsg: "ok",
                msgid: "MSGID" + Date.now()
              }
            }),
            { headers: { "Content-Type": "application/json" } }
          );
        } catch (error) {
          console.error("[\u7B2C\u4E09\u65B9API] \u53D1\u9001\u901A\u77E5\u5931\u8D25:", error);
          return new Response(
            JSON.stringify({
              message: "\u53D1\u9001\u5931\u8D25",
              response: {
                errcode: 1,
                errmsg: error.message
              }
            }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      }
    }
    return new Response(
      JSON.stringify({ success: false, message: "\u672A\u627E\u5230\u8BF7\u6C42\u7684\u8D44\u6E90" }),
      { status: 404, headers: { "Content-Type": "application/json" } }
    );
  }
};
function generateRandomSecret() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let result = "";
  for (let i = 0; i < 64; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
__name(generateRandomSecret, "generateRandomSecret");
async function getConfig(env) {
  try {
    if (!env.SUBSCRIPTIONS_KV) {
      console.error("[\u914D\u7F6E] KV\u5B58\u50A8\u672A\u7ED1\u5B9A");
      throw new Error("KV\u5B58\u50A8\u672A\u7ED1\u5B9A");
    }
    const data = await env.SUBSCRIPTIONS_KV.get("config");
    console.log("[\u914D\u7F6E] \u4ECEKV\u8BFB\u53D6\u914D\u7F6E:", data ? "\u6210\u529F" : "\u7A7A\u914D\u7F6E");
    const config = data ? JSON.parse(data) : {};
    let jwtSecret = config.JWT_SECRET;
    if (!jwtSecret || jwtSecret === "your-secret-key") {
      jwtSecret = generateRandomSecret();
      console.log("[\u914D\u7F6E] \u751F\u6210\u65B0\u7684JWT\u5BC6\u94A5");
      const updatedConfig = { ...config, JWT_SECRET: jwtSecret };
      await env.SUBSCRIPTIONS_KV.put("config", JSON.stringify(updatedConfig));
    }
    const finalConfig = {
      ADMIN_USERNAME: config.ADMIN_USERNAME || "admin",
      ADMIN_PASSWORD: config.ADMIN_PASSWORD || "password",
      JWT_SECRET: jwtSecret,
      TG_BOT_TOKEN: config.TG_BOT_TOKEN || "",
      TG_CHAT_ID: config.TG_CHAT_ID || "",
      NOTIFYX_API_KEY: config.NOTIFYX_API_KEY || "",
      WEBHOOK_URL: config.WEBHOOK_URL || "",
      WEBHOOK_METHOD: config.WEBHOOK_METHOD || "POST",
      WEBHOOK_HEADERS: config.WEBHOOK_HEADERS || "",
      WEBHOOK_TEMPLATE: config.WEBHOOK_TEMPLATE || "",
      SHOW_LUNAR: config.SHOW_LUNAR === true,
      WECHATBOT_WEBHOOK: config.WECHATBOT_WEBHOOK || "",
      WECHATBOT_MSG_TYPE: config.WECHATBOT_MSG_TYPE || "text",
      WECHATBOT_AT_MOBILES: config.WECHATBOT_AT_MOBILES || "",
      WECHATBOT_AT_ALL: config.WECHATBOT_AT_ALL || "false",
      RESEND_API_KEY: config.RESEND_API_KEY || "",
      EMAIL_FROM: config.EMAIL_FROM || "",
      EMAIL_FROM_NAME: config.EMAIL_FROM_NAME || "",
      EMAIL_TO: config.EMAIL_TO || "",
      BARK_DEVICE_KEY: config.BARK_DEVICE_KEY || "",
      BARK_SERVER: config.BARK_SERVER || "https://api.day.app",
      BARK_IS_ARCHIVE: config.BARK_IS_ARCHIVE || "false",
      ENABLED_NOTIFIERS: config.ENABLED_NOTIFIERS || ["notifyx"],
      TIMEZONE: config.TIMEZONE || "UTC",
      // 新增时区字段
      NOTIFICATION_HOURS: Array.isArray(config.NOTIFICATION_HOURS) ? config.NOTIFICATION_HOURS : [],
      THIRD_PARTY_API_TOKEN: config.THIRD_PARTY_API_TOKEN || ""
    };
    console.log("[\u914D\u7F6E] \u6700\u7EC8\u914D\u7F6E\u7528\u6237\u540D:", finalConfig.ADMIN_USERNAME);
    return finalConfig;
  } catch (error) {
    console.error("[\u914D\u7F6E] \u83B7\u53D6\u914D\u7F6E\u5931\u8D25:", error);
    const defaultJwtSecret = generateRandomSecret();
    return {
      ADMIN_USERNAME: "admin",
      ADMIN_PASSWORD: "password",
      JWT_SECRET: defaultJwtSecret,
      TG_BOT_TOKEN: "",
      TG_CHAT_ID: "",
      NOTIFYX_API_KEY: "",
      WEBHOOK_URL: "",
      WEBHOOK_METHOD: "POST",
      WEBHOOK_HEADERS: "",
      WEBHOOK_TEMPLATE: "",
      SHOW_LUNAR: true,
      WECHATBOT_WEBHOOK: "",
      WECHATBOT_MSG_TYPE: "text",
      WECHATBOT_AT_MOBILES: "",
      WECHATBOT_AT_ALL: "false",
      RESEND_API_KEY: "",
      EMAIL_FROM: "",
      EMAIL_FROM_NAME: "",
      EMAIL_TO: "",
      ENABLED_NOTIFIERS: ["notifyx"],
      NOTIFICATION_HOURS: [],
      TIMEZONE: "UTC",
      // 新增时区字段
      THIRD_PARTY_API_TOKEN: ""
    };
  }
}
__name(getConfig, "getConfig");
async function generateJWT(username, secret) {
  const header = { alg: "HS256", typ: "JWT" };
  const payload = { username, iat: Math.floor(Date.now() / 1e3) };
  const headerBase64 = btoa(JSON.stringify(header));
  const payloadBase64 = btoa(JSON.stringify(payload));
  const signatureInput = headerBase64 + "." + payloadBase64;
  const signature = await CryptoJS.HmacSHA256(signatureInput, secret);
  return headerBase64 + "." + payloadBase64 + "." + signature;
}
__name(generateJWT, "generateJWT");
async function verifyJWT(token, secret) {
  try {
    if (!token || !secret) {
      console.log("[JWT] Token\u6216Secret\u4E3A\u7A7A");
      return null;
    }
    const parts = token.split(".");
    if (parts.length !== 3) {
      console.log("[JWT] Token\u683C\u5F0F\u9519\u8BEF\uFF0C\u90E8\u5206\u6570\u91CF:", parts.length);
      return null;
    }
    const [headerBase64, payloadBase64, signature] = parts;
    const signatureInput = headerBase64 + "." + payloadBase64;
    const expectedSignature = await CryptoJS.HmacSHA256(signatureInput, secret);
    if (signature !== expectedSignature) {
      console.log("[JWT] \u7B7E\u540D\u9A8C\u8BC1\u5931\u8D25");
      return null;
    }
    const payload = JSON.parse(atob(payloadBase64));
    console.log("[JWT] \u9A8C\u8BC1\u6210\u529F\uFF0C\u7528\u6237:", payload.username);
    return payload;
  } catch (error) {
    console.error("[JWT] \u9A8C\u8BC1\u8FC7\u7A0B\u51FA\u9519:", error);
    return null;
  }
}
__name(verifyJWT, "verifyJWT");
async function getAllSubscriptions(env) {
  try {
    const data = await env.SUBSCRIPTIONS_KV.get("subscriptions");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
}
__name(getAllSubscriptions, "getAllSubscriptions");
async function getSubscription(id, env) {
  const subscriptions = await getAllSubscriptions(env);
  return subscriptions.find((s) => s.id === id);
}
__name(getSubscription, "getSubscription");
async function createSubscription(subscription, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    if (!subscription.name || !subscription.expiryDate) {
      return { success: false, message: "\u7F3A\u5C11\u5FC5\u586B\u5B57\u6BB5" };
    }
    let expiryDate = new Date(subscription.expiryDate);
    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || "UTC";
    const currentTime = getCurrentTimeInTimezone(timezone);
    let useLunar = !!subscription.useLunar;
    if (useLunar) {
      let lunar = lunarCalendar.solar2lunar(
        expiryDate.getFullYear(),
        expiryDate.getMonth() + 1,
        expiryDate.getDate()
      );
      if (lunar && subscription.periodValue && subscription.periodUnit) {
        while (expiryDate <= currentTime) {
          lunar = lunarBiz.addLunarPeriod(lunar, subscription.periodValue, subscription.periodUnit);
          const solar = lunarBiz.lunar2solar(lunar);
          expiryDate = new Date(solar.year, solar.month - 1, solar.day);
        }
        subscription.expiryDate = expiryDate.toISOString();
      }
    } else {
      if (expiryDate < currentTime && subscription.periodValue && subscription.periodUnit) {
        while (expiryDate < currentTime) {
          if (subscription.periodUnit === "day") {
            expiryDate.setDate(expiryDate.getDate() + subscription.periodValue);
          } else if (subscription.periodUnit === "month") {
            expiryDate.setMonth(expiryDate.getMonth() + subscription.periodValue);
          } else if (subscription.periodUnit === "year") {
            expiryDate.setFullYear(expiryDate.getFullYear() + subscription.periodValue);
          }
        }
        subscription.expiryDate = expiryDate.toISOString();
      }
    }
    const reminderSetting = resolveReminderSetting(subscription);
    const initialPaymentDate = subscription.startDate || currentTime.toISOString();
    const newSubscription = {
      id: Date.now().toString(),
      // 前端使用本地时间戳
      name: subscription.name,
      customType: subscription.customType || "",
      category: subscription.category ? subscription.category.trim() : "",
      startDate: subscription.startDate || null,
      expiryDate: subscription.expiryDate,
      periodValue: subscription.periodValue || 1,
      periodUnit: subscription.periodUnit || "month",
      reminderUnit: reminderSetting.unit,
      reminderValue: reminderSetting.value,
      reminderDays: reminderSetting.unit === "day" ? reminderSetting.value : void 0,
      reminderHours: reminderSetting.unit === "hour" ? reminderSetting.value : void 0,
      notes: subscription.notes || "",
      amount: subscription.amount || null,
      currency: subscription.currency || "CNY",
      // 使用传入的币种，默认为CNY  
      lastPaymentDate: initialPaymentDate,
      paymentHistory: subscription.amount ? [{
        id: Date.now().toString(),
        date: initialPaymentDate,
        amount: subscription.amount,
        type: "initial",
        note: "\u521D\u59CB\u8BA2\u9605",
        periodStart: subscription.startDate || initialPaymentDate,
        periodEnd: subscription.expiryDate
      }] : [],
      isActive: subscription.isActive !== false,
      autoRenew: subscription.autoRenew !== false,
      useLunar,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    subscriptions.push(newSubscription);
    await env.SUBSCRIPTIONS_KV.put("subscriptions", JSON.stringify(subscriptions));
    return { success: true, subscription: newSubscription };
  } catch (error) {
    console.error("\u521B\u5EFA\u8BA2\u9605\u5F02\u5E38\uFF1A", error && error.stack ? error.stack : error);
    return { success: false, message: error && error.message ? error.message : "\u521B\u5EFA\u8BA2\u9605\u5931\u8D25" };
  }
}
__name(createSubscription, "createSubscription");
async function updateSubscription(id, subscription, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex((s) => s.id === id);
    if (index === -1) {
      return { success: false, message: "\u8BA2\u9605\u4E0D\u5B58\u5728" };
    }
    if (!subscription.name || !subscription.expiryDate) {
      return { success: false, message: "\u7F3A\u5C11\u5FC5\u586B\u5B57\u6BB5" };
    }
    let expiryDate = new Date(subscription.expiryDate);
    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || "UTC";
    const currentTime = getCurrentTimeInTimezone(timezone);
    let useLunar = !!subscription.useLunar;
    if (useLunar) {
      let lunar = lunarCalendar.solar2lunar(
        expiryDate.getFullYear(),
        expiryDate.getMonth() + 1,
        expiryDate.getDate()
      );
      if (!lunar) {
        return { success: false, message: "\u519C\u5386\u65E5\u671F\u8D85\u51FA\u652F\u6301\u8303\u56F4\uFF081900-2100\u5E74\uFF09" };
      }
      if (lunar && expiryDate < currentTime && subscription.periodValue && subscription.periodUnit) {
        do {
          lunar = lunarBiz.addLunarPeriod(lunar, subscription.periodValue, subscription.periodUnit);
          const solar = lunarBiz.lunar2solar(lunar);
          expiryDate = new Date(solar.year, solar.month - 1, solar.day);
        } while (expiryDate < currentTime);
        subscription.expiryDate = expiryDate.toISOString();
      }
    } else {
      if (expiryDate < currentTime && subscription.periodValue && subscription.periodUnit) {
        while (expiryDate < currentTime) {
          if (subscription.periodUnit === "day") {
            expiryDate.setDate(expiryDate.getDate() + subscription.periodValue);
          } else if (subscription.periodUnit === "month") {
            expiryDate.setMonth(expiryDate.getMonth() + subscription.periodValue);
          } else if (subscription.periodUnit === "year") {
            expiryDate.setFullYear(expiryDate.getFullYear() + subscription.periodValue);
          }
        }
        subscription.expiryDate = expiryDate.toISOString();
      }
    }
    const reminderSource = {
      reminderUnit: subscription.reminderUnit !== void 0 ? subscription.reminderUnit : subscriptions[index].reminderUnit,
      reminderValue: subscription.reminderValue !== void 0 ? subscription.reminderValue : subscriptions[index].reminderValue,
      reminderHours: subscription.reminderHours !== void 0 ? subscription.reminderHours : subscriptions[index].reminderHours,
      reminderDays: subscription.reminderDays !== void 0 ? subscription.reminderDays : subscriptions[index].reminderDays
    };
    const reminderSetting = resolveReminderSetting(reminderSource);
    const oldSubscription = subscriptions[index];
    const newAmount = subscription.amount !== void 0 ? subscription.amount : oldSubscription.amount;
    let paymentHistory = oldSubscription.paymentHistory || [];
    if (newAmount !== oldSubscription.amount) {
      const initialPaymentIndex = paymentHistory.findIndex((p) => p.type === "initial");
      if (initialPaymentIndex !== -1) {
        paymentHistory[initialPaymentIndex] = {
          ...paymentHistory[initialPaymentIndex],
          amount: newAmount
        };
      }
    }
    subscriptions[index] = {
      ...subscriptions[index],
      name: subscription.name,
      customType: subscription.customType || subscriptions[index].customType || "",
      category: subscription.category !== void 0 ? subscription.category.trim() : subscriptions[index].category || "",
      startDate: subscription.startDate || subscriptions[index].startDate,
      expiryDate: subscription.expiryDate,
      periodValue: subscription.periodValue || subscriptions[index].periodValue || 1,
      periodUnit: subscription.periodUnit || subscriptions[index].periodUnit || "month",
      reminderUnit: reminderSetting.unit,
      reminderValue: reminderSetting.value,
      reminderDays: reminderSetting.unit === "day" ? reminderSetting.value : void 0,
      reminderHours: reminderSetting.unit === "hour" ? reminderSetting.value : void 0,
      notes: subscription.notes || "",
      amount: newAmount,
      // 使用新的变量
      currency: subscription.currency || subscriptions[index].currency || "CNY",
      // 更新币种
      lastPaymentDate: subscriptions[index].lastPaymentDate || subscriptions[index].startDate || subscriptions[index].createdAt || currentTime.toISOString(),
      paymentHistory,
      // 保存更新后的支付历史
      isActive: subscription.isActive !== void 0 ? subscription.isActive : subscriptions[index].isActive,
      autoRenew: subscription.autoRenew !== void 0 ? subscription.autoRenew : subscriptions[index].autoRenew !== void 0 ? subscriptions[index].autoRenew : true,
      useLunar,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await env.SUBSCRIPTIONS_KV.put("subscriptions", JSON.stringify(subscriptions));
    return { success: true, subscription: subscriptions[index] };
  } catch (error) {
    return { success: false, message: "\u66F4\u65B0\u8BA2\u9605\u5931\u8D25" };
  }
}
__name(updateSubscription, "updateSubscription");
async function deleteSubscription(id, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const filteredSubscriptions = subscriptions.filter((s) => s.id !== id);
    if (filteredSubscriptions.length === subscriptions.length) {
      return { success: false, message: "\u8BA2\u9605\u4E0D\u5B58\u5728" };
    }
    await env.SUBSCRIPTIONS_KV.put("subscriptions", JSON.stringify(filteredSubscriptions));
    return { success: true };
  } catch (error) {
    return { success: false, message: "\u5220\u9664\u8BA2\u9605\u5931\u8D25" };
  }
}
__name(deleteSubscription, "deleteSubscription");
async function manualRenewSubscription(id, env, options = {}) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex((s) => s.id === id);
    if (index === -1) {
      return { success: false, message: "\u8BA2\u9605\u4E0D\u5B58\u5728" };
    }
    const subscription = subscriptions[index];
    if (!subscription.periodValue || !subscription.periodUnit) {
      return { success: false, message: "\u8BA2\u9605\u672A\u8BBE\u7F6E\u7EED\u8BA2\u5468\u671F" };
    }
    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || "UTC";
    const currentTime = getCurrentTimeInTimezone(timezone);
    const paymentDate = options.paymentDate ? new Date(options.paymentDate) : currentTime;
    const amount = options.amount !== void 0 ? options.amount : subscription.amount || 0;
    const periodMultiplier = options.periodMultiplier || 1;
    const note = options.note || "\u624B\u52A8\u7EED\u8BA2";
    let expiryDate = new Date(subscription.expiryDate);
    let newExpiryDate;
    if (subscription.useLunar) {
      const lunar = lunarCalendar.solar2lunar(
        expiryDate.getFullYear(),
        expiryDate.getMonth() + 1,
        expiryDate.getDate()
      );
      let nextLunar = lunar;
      for (let i = 0; i < periodMultiplier; i++) {
        nextLunar = lunarBiz.addLunarPeriod(nextLunar, subscription.periodValue, subscription.periodUnit);
      }
      const solar = lunarBiz.lunar2solar(nextLunar);
      newExpiryDate = new Date(solar.year, solar.month - 1, solar.day);
    } else {
      newExpiryDate = new Date(expiryDate);
      const totalPeriodValue = subscription.periodValue * periodMultiplier;
      if (subscription.periodUnit === "day") {
        newExpiryDate.setDate(expiryDate.getDate() + totalPeriodValue);
      } else if (subscription.periodUnit === "month") {
        newExpiryDate.setMonth(expiryDate.getMonth() + totalPeriodValue);
      } else if (subscription.periodUnit === "year") {
        newExpiryDate.setFullYear(expiryDate.getFullYear() + totalPeriodValue);
      }
    }
    const paymentRecord = {
      id: Date.now().toString(),
      date: paymentDate.toISOString(),
      amount,
      type: "manual",
      note,
      periodStart: expiryDate.toISOString(),
      periodEnd: newExpiryDate.toISOString()
    };
    const paymentHistory = subscription.paymentHistory || [];
    paymentHistory.push(paymentRecord);
    subscriptions[index] = {
      ...subscription,
      expiryDate: newExpiryDate.toISOString(),
      lastPaymentDate: paymentDate.toISOString(),
      paymentHistory
    };
    await env.SUBSCRIPTIONS_KV.put("subscriptions", JSON.stringify(subscriptions));
    return { success: true, subscription: subscriptions[index], message: "\u7EED\u8BA2\u6210\u529F" };
  } catch (error) {
    console.error("\u624B\u52A8\u7EED\u8BA2\u5931\u8D25:", error);
    return { success: false, message: "\u7EED\u8BA2\u5931\u8D25: " + error.message };
  }
}
__name(manualRenewSubscription, "manualRenewSubscription");
async function deletePaymentRecord(subscriptionId, paymentId, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex((s) => s.id === subscriptionId);
    if (index === -1) {
      return { success: false, message: "\u8BA2\u9605\u4E0D\u5B58\u5728" };
    }
    const subscription = subscriptions[index];
    const paymentHistory = subscription.paymentHistory || [];
    const paymentIndex = paymentHistory.findIndex((p) => p.id === paymentId);
    if (paymentIndex === -1) {
      return { success: false, message: "\u652F\u4ED8\u8BB0\u5F55\u4E0D\u5B58\u5728" };
    }
    const deletedPayment = paymentHistory[paymentIndex];
    paymentHistory.splice(paymentIndex, 1);
    let newExpiryDate = subscription.expiryDate;
    let newLastPaymentDate = subscription.lastPaymentDate;
    if (paymentHistory.length > 0) {
      const sortedByPeriodEnd = [...paymentHistory].sort((a, b) => {
        const dateA = a.periodEnd ? new Date(a.periodEnd) : /* @__PURE__ */ new Date(0);
        const dateB = b.periodEnd ? new Date(b.periodEnd) : /* @__PURE__ */ new Date(0);
        return dateB - dateA;
      });
      if (sortedByPeriodEnd[0].periodEnd) {
        newExpiryDate = sortedByPeriodEnd[0].periodEnd;
      }
      const sortedByDate = [...paymentHistory].sort((a, b) => new Date(b.date) - new Date(a.date));
      newLastPaymentDate = sortedByDate[0].date;
    } else {
      if (deletedPayment.periodStart) {
        newExpiryDate = deletedPayment.periodStart;
      }
      newLastPaymentDate = subscription.startDate || subscription.createdAt || subscription.expiryDate;
    }
    subscriptions[index] = {
      ...subscription,
      expiryDate: newExpiryDate,
      paymentHistory,
      lastPaymentDate: newLastPaymentDate
    };
    await env.SUBSCRIPTIONS_KV.put("subscriptions", JSON.stringify(subscriptions));
    return { success: true, subscription: subscriptions[index], message: "\u652F\u4ED8\u8BB0\u5F55\u5DF2\u5220\u9664" };
  } catch (error) {
    console.error("\u5220\u9664\u652F\u4ED8\u8BB0\u5F55\u5931\u8D25:", error);
    return { success: false, message: "\u5220\u9664\u5931\u8D25: " + error.message };
  }
}
__name(deletePaymentRecord, "deletePaymentRecord");
async function updatePaymentRecord(subscriptionId, paymentId, paymentData, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex((s) => s.id === subscriptionId);
    if (index === -1) {
      return { success: false, message: "\u8BA2\u9605\u4E0D\u5B58\u5728" };
    }
    const subscription = subscriptions[index];
    const paymentHistory = subscription.paymentHistory || [];
    const paymentIndex = paymentHistory.findIndex((p) => p.id === paymentId);
    if (paymentIndex === -1) {
      return { success: false, message: "\u652F\u4ED8\u8BB0\u5F55\u4E0D\u5B58\u5728" };
    }
    paymentHistory[paymentIndex] = {
      ...paymentHistory[paymentIndex],
      date: paymentData.date || paymentHistory[paymentIndex].date,
      amount: paymentData.amount !== void 0 ? paymentData.amount : paymentHistory[paymentIndex].amount,
      note: paymentData.note !== void 0 ? paymentData.note : paymentHistory[paymentIndex].note
    };
    const sortedPayments = [...paymentHistory].sort((a, b) => new Date(b.date) - new Date(a.date));
    const newLastPaymentDate = sortedPayments[0].date;
    subscriptions[index] = {
      ...subscription,
      paymentHistory,
      lastPaymentDate: newLastPaymentDate
    };
    await env.SUBSCRIPTIONS_KV.put("subscriptions", JSON.stringify(subscriptions));
    return { success: true, subscription: subscriptions[index], message: "\u652F\u4ED8\u8BB0\u5F55\u5DF2\u66F4\u65B0" };
  } catch (error) {
    console.error("\u66F4\u65B0\u652F\u4ED8\u8BB0\u5F55\u5931\u8D25:", error);
    return { success: false, message: "\u66F4\u65B0\u5931\u8D25: " + error.message };
  }
}
__name(updatePaymentRecord, "updatePaymentRecord");
async function toggleSubscriptionStatus(id, isActive, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex((s) => s.id === id);
    if (index === -1) {
      return { success: false, message: "\u8BA2\u9605\u4E0D\u5B58\u5728" };
    }
    subscriptions[index] = {
      ...subscriptions[index],
      isActive,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await env.SUBSCRIPTIONS_KV.put("subscriptions", JSON.stringify(subscriptions));
    return { success: true, subscription: subscriptions[index] };
  } catch (error) {
    return { success: false, message: "\u66F4\u65B0\u8BA2\u9605\u72B6\u6001\u5931\u8D25" };
  }
}
__name(toggleSubscriptionStatus, "toggleSubscriptionStatus");
async function testSingleSubscriptionNotification(id, env) {
  try {
    const subscription = await getSubscription(id, env);
    if (!subscription) {
      return { success: false, message: "\u672A\u627E\u5230\u8BE5\u8BA2\u9605" };
    }
    const config = await getConfig(env);
    const title = `\u624B\u52A8\u6D4B\u8BD5\u901A\u77E5: ${subscription.name}`;
    const showLunar = config.SHOW_LUNAR === true;
    let lunarExpiryText = "";
    if (showLunar) {
      const expiryDateObj = new Date(subscription.expiryDate);
      const lunarExpiry = lunarCalendar.solar2lunar(expiryDateObj.getFullYear(), expiryDateObj.getMonth() + 1, expiryDateObj.getDate());
      lunarExpiryText = lunarExpiry ? ` (\u519C\u5386: ${lunarExpiry.fullStr})` : "";
    }
    const timezone = config?.TIMEZONE || "UTC";
    const formattedExpiryDate = formatTimeInTimezone(new Date(subscription.expiryDate), timezone, "date");
    const currentTime = formatTimeInTimezone(/* @__PURE__ */ new Date(), timezone, "datetime");
    const calendarType = subscription.useLunar ? "\u519C\u5386" : "\u516C\u5386";
    const autoRenewText = subscription.autoRenew ? "\u662F" : "\u5426";
    const amountText = subscription.amount ? `
\u91D1\u989D: \xA5${subscription.amount.toFixed(2)}/\u5468\u671F` : "";
    const commonContent = `**\u8BA2\u9605\u8BE6\u60C5**
\u7C7B\u578B: ${subscription.customType || "\u5176\u4ED6"}${amountText}
\u65E5\u5386\u7C7B\u578B: ${calendarType}
\u5230\u671F\u65E5\u671F: ${formattedExpiryDate}${lunarExpiryText}
\u81EA\u52A8\u7EED\u671F: ${autoRenewText}
\u5907\u6CE8: ${subscription.notes || "\u65E0"}
\u53D1\u9001\u65F6\u95F4: ${currentTime}
\u5F53\u524D\u65F6\u533A: ${formatTimezoneDisplay(timezone)}`;
    const tags = extractTagsFromSubscriptions([subscription]);
    await sendNotificationToAllChannels(title, commonContent, config, "[\u624B\u52A8\u6D4B\u8BD5]", {
      metadata: { tags }
    });
    return { success: true, message: "\u6D4B\u8BD5\u901A\u77E5\u5DF2\u53D1\u9001\u5230\u6240\u6709\u542F\u7528\u7684\u6E20\u9053" };
  } catch (error) {
    console.error("[\u624B\u52A8\u6D4B\u8BD5] \u53D1\u9001\u5931\u8D25:", error);
    return { success: false, message: "\u53D1\u9001\u65F6\u53D1\u751F\u9519\u8BEF: " + error.message };
  }
}
__name(testSingleSubscriptionNotification, "testSingleSubscriptionNotification");
async function sendWebhookNotification(title, content, config, metadata = {}) {
  try {
    if (!config.WEBHOOK_URL) {
      console.error("[Webhook\u901A\u77E5] \u901A\u77E5\u672A\u914D\u7F6E\uFF0C\u7F3A\u5C11URL");
      return false;
    }
    console.log("[Webhook\u901A\u77E5] \u5F00\u59CB\u53D1\u9001\u901A\u77E5\u5230: " + config.WEBHOOK_URL);
    let requestBody;
    let headers = { "Content-Type": "application/json" };
    if (config.WEBHOOK_HEADERS) {
      try {
        const customHeaders = JSON.parse(config.WEBHOOK_HEADERS);
        headers = { ...headers, ...customHeaders };
      } catch (error) {
        console.warn("[Webhook\u901A\u77E5] \u81EA\u5B9A\u4E49\u8BF7\u6C42\u5934\u683C\u5F0F\u9519\u8BEF\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u8BF7\u6C42\u5934");
      }
    }
    const tagsArray = Array.isArray(metadata.tags) ? metadata.tags.filter((tag) => typeof tag === "string" && tag.trim().length > 0).map((tag) => tag.trim()) : [];
    const tagsBlock = tagsArray.length ? tagsArray.map((tag) => `- ${tag}`).join("\n") : "";
    const tagsLine = tagsArray.length ? "\u6807\u7B7E\uFF1A" + tagsArray.join("\u3001") : "";
    const timestamp = formatTimeInTimezone(/* @__PURE__ */ new Date(), config?.TIMEZONE || "UTC", "datetime");
    const formattedMessage = [title, content, tagsLine, `\u53D1\u9001\u65F6\u95F4\uFF1A${timestamp}`].filter((section) => section && section.trim().length > 0).join("\n\n");
    const templateData = {
      title,
      content,
      tags: tagsBlock,
      tagsLine,
      rawTags: tagsArray,
      timestamp,
      formattedMessage,
      message: formattedMessage
    };
    const escapeForJson = /* @__PURE__ */ __name((value) => {
      if (value === null || value === void 0) {
        return "";
      }
      return JSON.stringify(String(value)).slice(1, -1);
    }, "escapeForJson");
    const applyTemplate = /* @__PURE__ */ __name((template, data) => {
      const templateString = JSON.stringify(template);
      const replaced = templateString.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key) => {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
          return escapeForJson(data[key]);
        }
        return "";
      });
      return JSON.parse(replaced);
    }, "applyTemplate");
    if (config.WEBHOOK_TEMPLATE) {
      try {
        const template = JSON.parse(config.WEBHOOK_TEMPLATE);
        requestBody = applyTemplate(template, templateData);
      } catch (error) {
        console.warn("[Webhook\u901A\u77E5] \u6D88\u606F\u6A21\u677F\u683C\u5F0F\u9519\u8BEF\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u683C\u5F0F");
        requestBody = {
          title,
          content,
          tags: tagsArray,
          tagsLine,
          timestamp,
          message: formattedMessage
        };
      }
    } else {
      requestBody = {
        title,
        content,
        tags: tagsArray,
        tagsLine,
        timestamp,
        message: formattedMessage
      };
    }
    const response = await fetch(config.WEBHOOK_URL, {
      method: config.WEBHOOK_METHOD || "POST",
      headers,
      body: JSON.stringify(requestBody)
    });
    const result = await response.text();
    console.log("[Webhook\u901A\u77E5] \u53D1\u9001\u7ED3\u679C:", response.status, result);
    return response.ok;
  } catch (error) {
    console.error("[Webhook\u901A\u77E5] \u53D1\u9001\u901A\u77E5\u5931\u8D25:", error);
    return false;
  }
}
__name(sendWebhookNotification, "sendWebhookNotification");
async function sendWeComNotification(message, config) {
  console.log("[\u4F01\u4E1A\u5FAE\u4FE1] \u901A\u77E5\u529F\u80FD\u672A\u5B9E\u73B0");
  return { success: false, message: "\u4F01\u4E1A\u5FAE\u4FE1\u901A\u77E5\u529F\u80FD\u672A\u5B9E\u73B0" };
}
__name(sendWeComNotification, "sendWeComNotification");
async function sendWechatBotNotification(title, content, config) {
  try {
    if (!config.WECHATBOT_WEBHOOK) {
      console.error("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] \u901A\u77E5\u672A\u914D\u7F6E\uFF0C\u7F3A\u5C11Webhook URL");
      return false;
    }
    console.log("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] \u5F00\u59CB\u53D1\u9001\u901A\u77E5\u5230: " + config.WECHATBOT_WEBHOOK);
    let messageData;
    const msgType = config.WECHATBOT_MSG_TYPE || "text";
    if (msgType === "markdown") {
      const markdownContent = `# ${title}

${content}`;
      messageData = {
        msgtype: "markdown",
        markdown: {
          content: markdownContent
        }
      };
    } else {
      const textContent = `${title}

${content}`;
      messageData = {
        msgtype: "text",
        text: {
          content: textContent
        }
      };
    }
    if (config.WECHATBOT_AT_ALL === "true") {
      if (msgType === "text") {
        messageData.text.mentioned_list = ["@all"];
      }
    } else if (config.WECHATBOT_AT_MOBILES) {
      const mobiles = config.WECHATBOT_AT_MOBILES.split(",").map((m) => m.trim()).filter((m) => m);
      if (mobiles.length > 0) {
        if (msgType === "text") {
          messageData.text.mentioned_mobile_list = mobiles;
        }
      }
    }
    console.log("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] \u53D1\u9001\u6D88\u606F\u6570\u636E:", JSON.stringify(messageData, null, 2));
    const response = await fetch(config.WECHATBOT_WEBHOOK, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(messageData)
    });
    const responseText = await response.text();
    console.log("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] \u54CD\u5E94\u72B6\u6001:", response.status);
    console.log("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] \u54CD\u5E94\u5185\u5BB9:", responseText);
    if (response.ok) {
      try {
        const result = JSON.parse(responseText);
        if (result.errcode === 0) {
          console.log("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] \u901A\u77E5\u53D1\u9001\u6210\u529F");
          return true;
        } else {
          console.error("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] \u53D1\u9001\u5931\u8D25\uFF0C\u9519\u8BEF\u7801:", result.errcode, "\u9519\u8BEF\u4FE1\u606F:", result.errmsg);
          return false;
        }
      } catch (parseError) {
        console.error("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] \u89E3\u6790\u54CD\u5E94\u5931\u8D25:", parseError);
        return false;
      }
    } else {
      console.error("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] HTTP\u8BF7\u6C42\u5931\u8D25\uFF0C\u72B6\u6001\u7801:", response.status);
      return false;
    }
  } catch (error) {
    console.error("[\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA] \u53D1\u9001\u901A\u77E5\u5931\u8D25:", error);
    return false;
  }
}
__name(sendWechatBotNotification, "sendWechatBotNotification");
function resolveReminderSetting(subscription) {
  const defaultDays = subscription && subscription.reminderDays !== void 0 ? Number(subscription.reminderDays) : 7;
  let unit = subscription && subscription.reminderUnit === "hour" ? "hour" : "day";
  let value;
  if (unit === "hour") {
    if (subscription && subscription.reminderValue !== void 0 && subscription.reminderValue !== null && !isNaN(Number(subscription.reminderValue))) {
      value = Number(subscription.reminderValue);
    } else if (subscription && subscription.reminderHours !== void 0 && subscription.reminderHours !== null && !isNaN(Number(subscription.reminderHours))) {
      value = Number(subscription.reminderHours);
    } else {
      value = 0;
    }
  } else {
    if (subscription && subscription.reminderValue !== void 0 && subscription.reminderValue !== null && !isNaN(Number(subscription.reminderValue))) {
      value = Number(subscription.reminderValue);
    } else if (!isNaN(defaultDays)) {
      value = Number(defaultDays);
    } else {
      value = 7;
    }
  }
  if (value < 0 || isNaN(value)) {
    value = 0;
  }
  return { unit, value };
}
__name(resolveReminderSetting, "resolveReminderSetting");
function shouldTriggerReminder(reminder, daysDiff, hoursDiff) {
  if (!reminder) {
    return false;
  }
  if (reminder.unit === "hour") {
    if (reminder.value === 0) {
      return hoursDiff >= 0 && hoursDiff < 1;
    }
    return hoursDiff >= 0 && hoursDiff <= reminder.value;
  }
  if (reminder.value === 0) {
    return daysDiff === 0;
  }
  return daysDiff >= 0 && daysDiff <= reminder.value;
}
__name(shouldTriggerReminder, "shouldTriggerReminder");
function formatNotificationContent(subscriptions, config) {
  const showLunar = config.SHOW_LUNAR === true;
  const timezone = config?.TIMEZONE || "UTC";
  let content = "";
  for (const sub of subscriptions) {
    const typeText = sub.customType || "\u5176\u4ED6";
    const periodText = sub.periodValue && sub.periodUnit ? `(\u5468\u671F: ${sub.periodValue} ${{ day: "\u5929", month: "\u6708", year: "\u5E74" }[sub.periodUnit] || sub.periodUnit})` : "";
    const categoryText = sub.category ? sub.category : "\u672A\u5206\u7C7B";
    const reminderSetting = resolveReminderSetting(sub);
    const expiryDateObj = new Date(sub.expiryDate);
    const formattedExpiryDate = formatTimeInTimezone(expiryDateObj, timezone, "date");
    let lunarExpiryText = "";
    if (showLunar) {
      const lunarExpiry = lunarCalendar.solar2lunar(expiryDateObj.getFullYear(), expiryDateObj.getMonth() + 1, expiryDateObj.getDate());
      lunarExpiryText = lunarExpiry ? `
\u519C\u5386\u65E5\u671F: ${lunarExpiry.fullStr}` : "";
    }
    let statusText = "";
    let statusEmoji = "";
    if (sub.daysRemaining === 0) {
      statusEmoji = "\u26A0\uFE0F";
      statusText = "\u4ECA\u5929\u5230\u671F\uFF01";
    } else if (sub.daysRemaining < 0) {
      statusEmoji = "\u{1F6A8}";
      statusText = `\u5DF2\u8FC7\u671F ${Math.abs(sub.daysRemaining)} \u5929`;
    } else {
      statusEmoji = "\u{1F4C5}";
      statusText = `\u5C06\u5728 ${sub.daysRemaining} \u5929\u540E\u5230\u671F`;
    }
    const reminderSuffix = reminderSetting.value === 0 ? "\uFF08\u4EC5\u5230\u671F\u65F6\u63D0\u9192\uFF09" : reminderSetting.unit === "hour" ? "\uFF08\u5C0F\u65F6\u7EA7\u63D0\u9192\uFF09" : "";
    const reminderText = reminderSetting.unit === "hour" ? `\u63D0\u9192\u7B56\u7565: \u63D0\u524D ${reminderSetting.value} \u5C0F\u65F6${reminderSuffix}` : `\u63D0\u9192\u7B56\u7565: \u63D0\u524D ${reminderSetting.value} \u5929${reminderSuffix}`;
    const calendarType = sub.useLunar ? "\u519C\u5386" : "\u516C\u5386";
    const autoRenewText = sub.autoRenew ? "\u662F" : "\u5426";
    const amountText = sub.amount ? `
\u91D1\u989D: \xA5${sub.amount.toFixed(2)}/\u5468\u671F` : "";
    const subscriptionContent = `${statusEmoji} **${sub.name}**
\u7C7B\u578B: ${typeText} ${periodText}
\u5206\u7C7B: ${categoryText}${amountText}
\u65E5\u5386\u7C7B\u578B: ${calendarType}
\u5230\u671F\u65E5\u671F: ${formattedExpiryDate}${lunarExpiryText}
\u81EA\u52A8\u7EED\u671F: ${autoRenewText}
${reminderText}
\u5230\u671F\u72B6\u6001: ${statusText}`;
    let finalContent = sub.notes ? subscriptionContent + `
\u5907\u6CE8: ${sub.notes}` : subscriptionContent;
    content += finalContent + "\n\n";
  }
  const currentTime = formatTimeInTimezone(/* @__PURE__ */ new Date(), timezone, "datetime");
  content += `\u53D1\u9001\u65F6\u95F4: ${currentTime}
\u5F53\u524D\u65F6\u533A: ${formatTimezoneDisplay(timezone)}`;
  return content;
}
__name(formatNotificationContent, "formatNotificationContent");
async function sendNotificationToAllChannels(title, commonContent, config, logPrefix = "[\u5B9A\u65F6\u4EFB\u52A1]", options = {}) {
  const metadata = options.metadata || {};
  if (!config.ENABLED_NOTIFIERS || config.ENABLED_NOTIFIERS.length === 0) {
    console.log(`${logPrefix} \u672A\u542F\u7528\u4EFB\u4F55\u901A\u77E5\u6E20\u9053\u3002`);
    return;
  }
  if (config.ENABLED_NOTIFIERS.includes("notifyx")) {
    const notifyxContent = `## ${title}

${commonContent}`;
    const success = await sendNotifyXNotification(title, notifyxContent, `\u8BA2\u9605\u63D0\u9192`, config);
    console.log(`${logPrefix} \u53D1\u9001NotifyX\u901A\u77E5 ${success ? "\u6210\u529F" : "\u5931\u8D25"}`);
  }
  if (config.ENABLED_NOTIFIERS.includes("telegram")) {
    const telegramContent = `*${title}*

${commonContent}`;
    const success = await sendTelegramNotification(telegramContent, config);
    console.log(`${logPrefix} \u53D1\u9001Telegram\u901A\u77E5 ${success ? "\u6210\u529F" : "\u5931\u8D25"}`);
  }
  if (config.ENABLED_NOTIFIERS.includes("webhook")) {
    const webhookContent = commonContent.replace(/(\**|\*|##|#|`)/g, "");
    const success = await sendWebhookNotification(title, webhookContent, config, metadata);
    console.log(`${logPrefix} \u53D1\u9001Webhook\u901A\u77E5 ${success ? "\u6210\u529F" : "\u5931\u8D25"}`);
  }
  if (config.ENABLED_NOTIFIERS.includes("wechatbot")) {
    const wechatbotContent = commonContent.replace(/(\**|\*|##|#|`)/g, "");
    const success = await sendWechatBotNotification(title, wechatbotContent, config);
    console.log(`${logPrefix} \u53D1\u9001\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA\u901A\u77E5 ${success ? "\u6210\u529F" : "\u5931\u8D25"}`);
  }
  if (config.ENABLED_NOTIFIERS.includes("weixin")) {
    const weixinContent = `\u3010${title}\u3011

${commonContent.replace(/(\**|\*|##|#|`)/g, "")}`;
    const result = await sendWeComNotification(weixinContent, config);
    console.log(`${logPrefix} \u53D1\u9001\u4F01\u4E1A\u5FAE\u4FE1\u901A\u77E5 ${result.success ? "\u6210\u529F" : "\u5931\u8D25"}. ${result.message}`);
  }
  if (config.ENABLED_NOTIFIERS.includes("email")) {
    const emailContent = commonContent.replace(/(\**|\*|##|#|`)/g, "");
    const success = await sendEmailNotification(title, emailContent, config);
    console.log(`${logPrefix} \u53D1\u9001\u90AE\u4EF6\u901A\u77E5 ${success ? "\u6210\u529F" : "\u5931\u8D25"}`);
  }
  if (config.ENABLED_NOTIFIERS.includes("bark")) {
    const barkContent = commonContent.replace(/(\**|\*|##|#|`)/g, "");
    const success = await sendBarkNotification(title, barkContent, config);
    console.log(`${logPrefix} \u53D1\u9001Bark\u901A\u77E5 ${success ? "\u6210\u529F" : "\u5931\u8D25"}`);
  }
}
__name(sendNotificationToAllChannels, "sendNotificationToAllChannels");
async function sendTelegramNotification(message, config) {
  try {
    if (!config.TG_BOT_TOKEN || !config.TG_CHAT_ID) {
      console.error("[Telegram] \u901A\u77E5\u672A\u914D\u7F6E\uFF0C\u7F3A\u5C11Bot Token\u6216Chat ID");
      return false;
    }
    console.log("[Telegram] \u5F00\u59CB\u53D1\u9001\u901A\u77E5\u5230 Chat ID: " + config.TG_CHAT_ID);
    const url = "https://api.telegram.org/bot" + config.TG_BOT_TOKEN + "/sendMessage";
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: config.TG_CHAT_ID,
        text: message,
        parse_mode: "Markdown"
      })
    });
    const result = await response.json();
    console.log("[Telegram] \u53D1\u9001\u7ED3\u679C:", result);
    return result.ok;
  } catch (error) {
    console.error("[Telegram] \u53D1\u9001\u901A\u77E5\u5931\u8D25:", error);
    return false;
  }
}
__name(sendTelegramNotification, "sendTelegramNotification");
async function sendNotifyXNotification(title, content, description, config) {
  try {
    if (!config.NOTIFYX_API_KEY) {
      console.error("[NotifyX] \u901A\u77E5\u672A\u914D\u7F6E\uFF0C\u7F3A\u5C11API Key");
      return false;
    }
    console.log("[NotifyX] \u5F00\u59CB\u53D1\u9001\u901A\u77E5: " + title);
    const url = "https://www.notifyx.cn/api/v1/send/" + config.NOTIFYX_API_KEY;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        content,
        description: description || ""
      })
    });
    const result = await response.json();
    console.log("[NotifyX] \u53D1\u9001\u7ED3\u679C:", result);
    return result.status === "queued";
  } catch (error) {
    console.error("[NotifyX] \u53D1\u9001\u901A\u77E5\u5931\u8D25:", error);
    return false;
  }
}
__name(sendNotifyXNotification, "sendNotifyXNotification");
async function sendBarkNotification(title, content, config) {
  try {
    if (!config.BARK_DEVICE_KEY) {
      console.error("[Bark] \u901A\u77E5\u672A\u914D\u7F6E\uFF0C\u7F3A\u5C11\u8BBE\u5907Key");
      return false;
    }
    console.log("[Bark] \u5F00\u59CB\u53D1\u9001\u901A\u77E5\u5230\u8BBE\u5907: " + config.BARK_DEVICE_KEY);
    const serverUrl = config.BARK_SERVER || "https://api.day.app";
    const url = serverUrl + "/push";
    const payload = {
      title,
      body: content,
      device_key: config.BARK_DEVICE_KEY
    };
    if (config.BARK_IS_ARCHIVE === "true") {
      payload.isArchive = 1;
    }
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8"
      },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    console.log("[Bark] \u53D1\u9001\u7ED3\u679C:", result);
    return result.code === 200;
  } catch (error) {
    console.error("[Bark] \u53D1\u9001\u901A\u77E5\u5931\u8D25:", error);
    return false;
  }
}
__name(sendBarkNotification, "sendBarkNotification");
async function sendEmailNotification(title, content, config) {
  try {
    if (!config.RESEND_API_KEY || !config.EMAIL_FROM || !config.EMAIL_TO) {
      console.error("[\u90AE\u4EF6\u901A\u77E5] \u901A\u77E5\u672A\u914D\u7F6E\uFF0C\u7F3A\u5C11\u5FC5\u8981\u53C2\u6570");
      return false;
    }
    console.log("[\u90AE\u4EF6\u901A\u77E5] \u5F00\u59CB\u53D1\u9001\u90AE\u4EF6\u5230: " + config.EMAIL_TO);
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5; }
        .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px 20px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 24px; }
        .content { padding: 30px 20px; }
        .content h2 { color: #333; margin-top: 0; }
        .content p { color: #666; line-height: 1.6; margin: 16px 0; }
        .footer { background-color: #f8f9fa; padding: 20px; text-align: center; color: #666; font-size: 14px; }
        .highlight { background-color: #e3f2fd; padding: 15px; border-radius: 8px; margin: 20px 0; }
        .button { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>\u{1F4C5} ${title}</h1>
        </div>
        <div class="content">
            <div class="highlight">
                ${content.replace(/\n/g, "<br>")}
            </div>
            <p>\u6B64\u90AE\u4EF6\u7531\u8BA2\u9605\u7BA1\u7406\u7CFB\u7EDF\u81EA\u52A8\u53D1\u9001\uFF0C\u8BF7\u53CA\u65F6\u5904\u7406\u76F8\u5173\u8BA2\u9605\u4E8B\u52A1\u3002</p>
        </div>
        <div class="footer">
            <p>\u8BA2\u9605\u7BA1\u7406\u7CFB\u7EDF | \u53D1\u9001\u65F6\u95F4: ${formatTimeInTimezone(/* @__PURE__ */ new Date(), config?.TIMEZONE || "UTC", "datetime")}</p>
        </div>
    </div>
</body>
</html>`;
    const fromEmail = config.EMAIL_FROM_NAME ? `${config.EMAIL_FROM_NAME} <${config.EMAIL_FROM}>` : config.EMAIL_FROM;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${config.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromEmail,
        to: config.EMAIL_TO,
        subject: title,
        html: htmlContent,
        text: content
        // 纯文本备用
      })
    });
    const result = await response.json();
    console.log("[\u90AE\u4EF6\u901A\u77E5] \u53D1\u9001\u7ED3\u679C:", response.status, result);
    if (response.ok && result.id) {
      console.log("[\u90AE\u4EF6\u901A\u77E5] \u90AE\u4EF6\u53D1\u9001\u6210\u529F\uFF0CID:", result.id);
      return true;
    } else {
      console.error("[\u90AE\u4EF6\u901A\u77E5] \u90AE\u4EF6\u53D1\u9001\u5931\u8D25:", result);
      return false;
    }
  } catch (error) {
    console.error("[\u90AE\u4EF6\u901A\u77E5] \u53D1\u9001\u90AE\u4EF6\u5931\u8D25:", error);
    return false;
  }
}
__name(sendEmailNotification, "sendEmailNotification");
async function checkExpiringSubscriptions(env) {
  try {
    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || "UTC";
    const currentTime = getCurrentTimeInTimezone(timezone);
    console.log("[\u5B9A\u65F6\u4EFB\u52A1] \u5F00\u59CB\u68C0\u67E5\u5373\u5C06\u5230\u671F\u7684\u8BA2\u9605 UTC: " + (/* @__PURE__ */ new Date()).toISOString() + ", " + timezone + ": " + currentTime.toLocaleString("zh-CN", { timeZone: timezone }));
    const currentMidnight = getTimezoneMidnightTimestamp(currentTime, timezone);
    const rawNotificationHours = Array.isArray(config.NOTIFICATION_HOURS) ? config.NOTIFICATION_HOURS : [];
    const normalizedNotificationHours = rawNotificationHours.map((value) => String(value).trim()).filter((value) => value.length > 0).map((value) => value === "*" ? "*" : value.toUpperCase() === "ALL" ? "ALL" : value.padStart(2, "0"));
    const allowAllHours = normalizedNotificationHours.includes("*") || normalizedNotificationHours.includes("ALL");
    const hourFormatter = new Intl.DateTimeFormat("en-US", { timeZone: timezone, hour12: false, hour: "2-digit" });
    const currentHour = hourFormatter.format(currentTime);
    const shouldNotifyThisHour = allowAllHours || normalizedNotificationHours.length === 0 || normalizedNotificationHours.includes(currentHour);
    const subscriptions = await getAllSubscriptions(env);
    console.log("[\u5B9A\u65F6\u4EFB\u52A1] \u5171\u627E\u5230 " + subscriptions.length + " \u4E2A\u8BA2\u9605");
    const expiringSubscriptions = [];
    const updatedSubscriptions = [];
    let hasUpdates = false;
    for (const subscription of subscriptions) {
      if (subscription.isActive === false) {
        console.log('[\u5B9A\u65F6\u4EFB\u52A1] \u8BA2\u9605 "' + subscription.name + '" \u5DF2\u505C\u7528\uFF0C\u8DF3\u8FC7');
        continue;
      }
      const reminderSetting = resolveReminderSetting(subscription);
      let diffMs = 0;
      let diffHours = 0;
      let daysDiff;
      if (subscription.useLunar) {
        const expiryDate = new Date(subscription.expiryDate);
        let lunar = lunarCalendar.solar2lunar(
          expiryDate.getFullYear(),
          expiryDate.getMonth() + 1,
          expiryDate.getDate()
        );
        const solar = lunarBiz.lunar2solar(lunar);
        const lunarDate = new Date(solar.year, solar.month - 1, solar.day);
        const lunarMidnight = getTimezoneMidnightTimestamp(lunarDate, timezone);
        daysDiff = Math.round((lunarMidnight - currentMidnight) / MS_PER_DAY);
        console.log('[\u5B9A\u65F6\u4EFB\u52A1] \u8BA2\u9605 "' + subscription.name + '" \u5230\u671F\u65E5\u671F: ' + expiryDate.toISOString() + ", \u519C\u5386\u8F6C\u6362\u540E\u5348\u591C\u65F6\u95F4: " + new Date(lunarMidnight).toISOString() + ", \u5269\u4F59\u5929\u6570: " + daysDiff);
        diffMs = expiryDate.getTime() - currentTime.getTime();
        diffHours = diffMs / MS_PER_HOUR;
        if (daysDiff < 0 && subscription.periodValue && subscription.periodUnit && subscription.autoRenew !== false) {
          let nextLunar = lunar;
          do {
            nextLunar = lunarBiz.addLunarPeriod(nextLunar, subscription.periodValue, subscription.periodUnit);
            const solar2 = lunarBiz.lunar2solar(nextLunar);
            var newExpiryDate = new Date(solar2.year, solar2.month - 1, solar2.day);
            const newLunarMidnight = getTimezoneMidnightTimestamp(newExpiryDate, timezone);
            daysDiff = Math.round((newLunarMidnight - currentMidnight) / MS_PER_DAY);
            console.log('[\u5B9A\u65F6\u4EFB\u52A1] \u8BA2\u9605 "' + subscription.name + '" \u66F4\u65B0\u5230\u671F\u65E5\u671F: ' + newExpiryDate.toISOString() + ", \u519C\u5386\u8F6C\u6362\u540E\u5348\u591C\u65F6\u95F4: " + new Date(newLunarMidnight).toISOString() + ", \u5269\u4F59\u5929\u6570: " + daysDiff);
          } while (daysDiff < 0);
          diffMs = newExpiryDate.getTime() - currentTime.getTime();
          diffHours = diffMs / MS_PER_HOUR;
          const paymentRecord = {
            id: Date.now().toString() + "_" + Math.random().toString(36).substr(2, 9),
            date: currentTime.toISOString(),
            amount: subscription.amount || 0,
            type: "auto",
            note: "\u81EA\u52A8\u7EED\u8BA2",
            periodStart: expiryDate.toISOString(),
            periodEnd: newExpiryDate.toISOString()
          };
          const paymentHistory = subscription.paymentHistory || [];
          paymentHistory.push(paymentRecord);
          const updatedSubscription = {
            ...subscription,
            expiryDate: newExpiryDate.toISOString(),
            lastPaymentDate: currentTime.toISOString(),
            paymentHistory
          };
          updatedSubscriptions.push(updatedSubscription);
          hasUpdates = true;
          const shouldRemindAfterRenewal = shouldTriggerReminder(reminderSetting, daysDiff, diffHours);
          if (shouldRemindAfterRenewal) {
            console.log('[\u5B9A\u65F6\u4EFB\u52A1] \u8BA2\u9605 "' + subscription.name + '" \u5728\u63D0\u9192\u8303\u56F4\u5185\uFF0C\u5C06\u53D1\u9001\u901A\u77E5');
            expiringSubscriptions.push({
              ...updatedSubscription,
              daysRemaining: daysDiff,
              hoursRemaining: Math.round(diffHours)
            });
          }
          continue;
        }
      } else {
        const expiryDate = new Date(subscription.expiryDate);
        const expiryMidnight = getTimezoneMidnightTimestamp(expiryDate, timezone);
        daysDiff = Math.round((expiryMidnight - currentMidnight) / MS_PER_DAY);
        console.log('[\u5B9A\u65F6\u4EFB\u52A1] \u8BA2\u9605 "' + subscription.name + '" \u5230\u671F\u65E5\u671F: ' + expiryDate.toISOString() + ", \u65F6\u533A\u5348\u591C\u65F6\u95F4: " + new Date(expiryMidnight).toISOString() + ", \u5269\u4F59\u5929\u6570: " + daysDiff);
        diffMs = expiryDate.getTime() - currentTime.getTime();
        diffHours = diffMs / MS_PER_HOUR;
        if (daysDiff < 0 && subscription.periodValue && subscription.periodUnit && subscription.autoRenew !== false) {
          const newExpiryDate2 = new Date(expiryDate);
          if (subscription.periodUnit === "day") {
            newExpiryDate2.setDate(expiryDate.getDate() + subscription.periodValue);
          } else if (subscription.periodUnit === "month") {
            newExpiryDate2.setMonth(expiryDate.getMonth() + subscription.periodValue);
          } else if (subscription.periodUnit === "year") {
            newExpiryDate2.setFullYear(expiryDate.getFullYear() + subscription.periodValue);
          }
          let newExpiryMidnight = getTimezoneMidnightTimestamp(newExpiryDate2, timezone);
          while (newExpiryMidnight < currentMidnight) {
            console.log("[\u5B9A\u65F6\u4EFB\u52A1] \u65B0\u8BA1\u7B97\u7684\u5230\u671F\u65E5\u671F " + newExpiryDate2.toISOString() + " (\u65F6\u533A\u8F6C\u6362\u540E\u5348\u591C: " + new Date(newExpiryMidnight).toISOString() + ") \u4ECD\u7136\u8FC7\u671F\uFF0C\u7EE7\u7EED\u8BA1\u7B97\u4E0B\u4E00\u4E2A\u5468\u671F");
            if (subscription.periodUnit === "day") {
              newExpiryDate2.setDate(newExpiryDate2.getDate() + subscription.periodValue);
            } else if (subscription.periodUnit === "month") {
              newExpiryDate2.setMonth(newExpiryDate2.getMonth() + subscription.periodValue);
            } else if (subscription.periodUnit === "year") {
              newExpiryDate2.setFullYear(newExpiryDate2.getFullYear() + subscription.periodValue);
            }
            newExpiryMidnight = getTimezoneMidnightTimestamp(newExpiryDate2, timezone);
          }
          console.log('[\u5B9A\u65F6\u4EFB\u52A1] \u8BA2\u9605 "' + subscription.name + '" \u66F4\u65B0\u5230\u671F\u65E5\u671F: ' + newExpiryDate2.toISOString());
          diffMs = newExpiryDate2.getTime() - currentTime.getTime();
          diffHours = diffMs / MS_PER_HOUR;
          const paymentRecord = {
            id: Date.now().toString() + "_" + Math.random().toString(36).substr(2, 9),
            date: currentTime.toISOString(),
            amount: subscription.amount || 0,
            type: "auto",
            note: "\u81EA\u52A8\u7EED\u8BA2",
            periodStart: expiryDate.toISOString(),
            periodEnd: newExpiryDate2.toISOString()
          };
          const paymentHistory = subscription.paymentHistory || [];
          paymentHistory.push(paymentRecord);
          const updatedSubscription = {
            ...subscription,
            expiryDate: newExpiryDate2.toISOString(),
            lastPaymentDate: currentTime.toISOString(),
            paymentHistory
          };
          updatedSubscriptions.push(updatedSubscription);
          hasUpdates = true;
          const newDaysDiff = Math.round((newExpiryMidnight - currentMidnight) / MS_PER_DAY);
          const shouldRemindAfterRenewal = shouldTriggerReminder(reminderSetting, newDaysDiff, diffHours);
          if (shouldRemindAfterRenewal) {
            console.log('[\u5B9A\u65F6\u4EFB\u52A1] \u8BA2\u9605 "' + subscription.name + '" \u5728\u63D0\u9192\u8303\u56F4\u5185\uFF0C\u5C06\u53D1\u9001\u901A\u77E5');
            expiringSubscriptions.push({
              ...updatedSubscription,
              daysRemaining: newDaysDiff,
              hoursRemaining: Math.round(diffHours)
            });
          }
          continue;
        }
      }
      diffMs = new Date(subscription.expiryDate).getTime() - currentTime.getTime();
      diffHours = diffMs / MS_PER_HOUR;
      const shouldRemind = shouldTriggerReminder(reminderSetting, daysDiff, diffHours);
      if (daysDiff < 0 && subscription.autoRenew === false) {
        console.log('[\u5B9A\u65F6\u4EFB\u52A1] \u8BA2\u9605 "' + subscription.name + '" \u5DF2\u8FC7\u671F\u4E14\u672A\u542F\u7528\u81EA\u52A8\u7EED\u8BA2\uFF0C\u5C06\u53D1\u9001\u8FC7\u671F\u901A\u77E5');
        expiringSubscriptions.push({
          ...subscription,
          daysRemaining: daysDiff,
          hoursRemaining: Math.round(diffHours)
        });
      } else if (shouldRemind) {
        console.log('[\u5B9A\u65F6\u4EFB\u52A1] \u8BA2\u9605 "' + subscription.name + '" \u5728\u63D0\u9192\u8303\u56F4\u5185\uFF0C\u5C06\u53D1\u9001\u901A\u77E5');
        expiringSubscriptions.push({
          ...subscription,
          daysRemaining: daysDiff,
          hoursRemaining: Math.round(diffHours)
        });
      }
    }
    if (hasUpdates) {
      const mergedSubscriptions = subscriptions.map((sub) => {
        const updated = updatedSubscriptions.find((u) => u.id === sub.id);
        return updated || sub;
      });
      await env.SUBSCRIPTIONS_KV.put("subscriptions", JSON.stringify(mergedSubscriptions));
    }
    if (expiringSubscriptions.length > 0) {
      if (!shouldNotifyThisHour) {
        console.log("[\u5B9A\u65F6\u4EFB\u52A1] \u5F53\u524D\u5C0F\u65F6 " + currentHour + " \u672A\u914D\u7F6E\u4E3A\u63A8\u9001\u65F6\u95F4\uFF0C\u8DF3\u8FC7\u53D1\u9001\u901A\u77E5");
        expiringSubscriptions.length = 0;
      } else {
        expiringSubscriptions.sort((a, b) => a.daysRemaining - b.daysRemaining);
        const commonContent = formatNotificationContent(expiringSubscriptions, config);
        const metadataTags = extractTagsFromSubscriptions(expiringSubscriptions);
        const title = "\u8BA2\u9605\u5230\u671F\u63D0\u9192";
        await sendNotificationToAllChannels(title, commonContent, config, "[\u5B9A\u65F6\u4EFB\u52A1]", {
          metadata: { tags: metadataTags }
        });
      }
    }
  } catch (error) {
    console.error("[\u5B9A\u65F6\u4EFB\u52A1] \u68C0\u67E5\u5373\u5C06\u5230\u671F\u7684\u8BA2\u9605\u5931\u8D25:", error);
  }
}
__name(checkExpiringSubscriptions, "checkExpiringSubscriptions");
function getCookieValue(cookieString, key) {
  if (!cookieString) return null;
  const match = cookieString.match(new RegExp("(^| )" + key + "=([^;]+)"));
  return match ? match[2] : null;
}
__name(getCookieValue, "getCookieValue");
async function handleRequest(request, env, ctx) {
  return new Response(loginPage, {
    headers: { "Content-Type": "text/html; charset=utf-8" }
  });
}
__name(handleRequest, "handleRequest");
var CryptoJS = {
  HmacSHA256: /* @__PURE__ */ __name(function(message, key) {
    const keyData = new TextEncoder().encode(key);
    const messageData = new TextEncoder().encode(message);
    return Promise.resolve().then(() => {
      return crypto.subtle.importKey(
        "raw",
        keyData,
        { name: "HMAC", hash: { name: "SHA-256" } },
        false,
        ["sign"]
      );
    }).then((cryptoKey) => {
      return crypto.subtle.sign(
        "HMAC",
        cryptoKey,
        messageData
      );
    }).then((buffer) => {
      const hashArray = Array.from(new Uint8Array(buffer));
      return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
    });
  }, "HmacSHA256")
};
var index_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/debug") {
      try {
        const config = await getConfig(env);
        const debugInfo = {
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          // 使用UTC时间戳
          pathname: url.pathname,
          kvBinding: !!env.SUBSCRIPTIONS_KV,
          configExists: !!config,
          adminUsername: config.ADMIN_USERNAME,
          hasJwtSecret: !!config.JWT_SECRET,
          jwtSecretLength: config.JWT_SECRET ? config.JWT_SECRET.length : 0
        };
        return new Response(`
<!DOCTYPE html>
<html>
<head>
  <title>\u8C03\u8BD5\u4FE1\u606F</title>
  <style>
    body { font-family: monospace; padding: 20px; background: #f5f5f5; }
    .info { background: white; padding: 15px; margin: 10px 0; border-radius: 5px; }
    .success { color: green; }
    .error { color: red; }
  </style>
</head>
<body>
  <h1>\u7CFB\u7EDF\u8C03\u8BD5\u4FE1\u606F</h1>
  <div class="info">
    <h3>\u57FA\u672C\u4FE1\u606F</h3>
    <p>\u65F6\u95F4: ${debugInfo.timestamp}</p>
    <p>\u8DEF\u5F84: ${debugInfo.pathname}</p>
    <p class="${debugInfo.kvBinding ? "success" : "error"}">KV\u7ED1\u5B9A: ${debugInfo.kvBinding ? "\u2713" : "\u2717"}</p>
  </div>

  <div class="info">
    <h3>\u914D\u7F6E\u4FE1\u606F</h3>
    <p class="${debugInfo.configExists ? "success" : "error"}">\u914D\u7F6E\u5B58\u5728: ${debugInfo.configExists ? "\u2713" : "\u2717"}</p>
    <p>\u7BA1\u7406\u5458\u7528\u6237\u540D: ${debugInfo.adminUsername}</p>
    <p class="${debugInfo.hasJwtSecret ? "success" : "error"}">JWT\u5BC6\u94A5: ${debugInfo.hasJwtSecret ? "\u2713" : "\u2717"} (\u957F\u5EA6: ${debugInfo.jwtSecretLength})</p>
  </div>

  <div class="info">
    <h3>\u89E3\u51B3\u65B9\u6848</h3>
    <p>1. \u786E\u4FDDKV\u547D\u540D\u7A7A\u95F4\u5DF2\u6B63\u786E\u7ED1\u5B9A\u4E3A SUBSCRIPTIONS_KV</p>
    <p>2. \u5C1D\u8BD5\u8BBF\u95EE <a href="/">/</a> \u8FDB\u884C\u767B\u5F55</p>
    <p>3. \u5982\u679C\u4ECD\u6709\u95EE\u9898\uFF0C\u8BF7\u68C0\u67E5Cloudflare Workers\u65E5\u5FD7</p>
  </div>
</body>
</html>`, {
          headers: { "Content-Type": "text/html; charset=utf-8" }
        });
      } catch (error) {
        return new Response(`\u8C03\u8BD5\u9875\u9762\u9519\u8BEF: ${error.message}`, {
          status: 500,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    }
    if (url.pathname.startsWith("/api")) {
      return api.handleRequest(request, env, ctx);
    } else if (url.pathname.startsWith("/admin")) {
      return admin.handleRequest(request, env, ctx);
    } else {
      return handleRequest(request, env, ctx);
    }
  },
  async scheduled(event, env, ctx) {
    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || "UTC";
    const currentTime = getCurrentTimeInTimezone(timezone);
    console.log("[Workers] \u5B9A\u65F6\u4EFB\u52A1\u89E6\u53D1 UTC:", (/* @__PURE__ */ new Date()).toISOString(), timezone + ":", currentTime.toLocaleString("zh-CN", { timeZone: timezone }));
    await checkExpiringSubscriptions(env);
  }
};
var EXCHANGE_RATES = {
  "CNY": 1,
  "USD": 6.98,
  "HKD": 0.9,
  "TWD": 0.22,
  "JPY": 0.044,
  "EUR": 8.16,
  "GBP": 9.4,
  "KRW": 48e-4
};
function convertToCNY(amount, currency) {
  if (!amount || amount <= 0) return 0;
  const code = currency || "CNY";
  const rate = EXCHANGE_RATES[code] || 1;
  return amount * rate;
}
__name(convertToCNY, "convertToCNY");
function calculateMonthlyExpense(subscriptions, timezone) {
  const now = getCurrentTimeInTimezone(timezone);
  const parts = getTimezoneDateParts(now, timezone);
  const currentYear = parts.year;
  const currentMonth = parts.month;
  let amount = 0;
  subscriptions.forEach((sub) => {
    const paymentHistory = sub.paymentHistory || [];
    paymentHistory.forEach((payment) => {
      if (!payment.amount || payment.amount <= 0) return;
      const paymentDate = new Date(payment.date);
      const paymentParts = getTimezoneDateParts(paymentDate, timezone);
      if (paymentParts.year === currentYear && paymentParts.month === currentMonth) {
        amount += convertToCNY(payment.amount, sub.currency);
      }
    });
  });
  const lastMonth = currentMonth === 1 ? 12 : currentMonth - 1;
  const lastMonthYear = currentMonth === 1 ? currentYear - 1 : currentYear;
  let lastMonthAmount = 0;
  subscriptions.forEach((sub) => {
    const paymentHistory = sub.paymentHistory || [];
    paymentHistory.forEach((payment) => {
      if (!payment.amount || payment.amount <= 0) return;
      const paymentDate = new Date(payment.date);
      const paymentParts = getTimezoneDateParts(paymentDate, timezone);
      if (paymentParts.year === lastMonthYear && paymentParts.month === lastMonth) {
        lastMonthAmount += convertToCNY(payment.amount, sub.currency);
      }
    });
  });
  let trend = 0;
  let trendDirection = "flat";
  if (lastMonthAmount > 0) {
    trend = Math.round((amount - lastMonthAmount) / lastMonthAmount * 100);
    if (trend > 0) trendDirection = "up";
    else if (trend < 0) trendDirection = "down";
  } else if (amount > 0) {
    trend = 100;
    trendDirection = "up";
  }
  return { amount, trend: Math.abs(trend), trendDirection };
}
__name(calculateMonthlyExpense, "calculateMonthlyExpense");
function calculateYearlyExpense(subscriptions, timezone) {
  const now = getCurrentTimeInTimezone(timezone);
  const parts = getTimezoneDateParts(now, timezone);
  const currentYear = parts.year;
  let amount = 0;
  subscriptions.forEach((sub) => {
    const paymentHistory = sub.paymentHistory || [];
    paymentHistory.forEach((payment) => {
      if (!payment.amount || payment.amount <= 0) return;
      const paymentDate = new Date(payment.date);
      const paymentParts = getTimezoneDateParts(paymentDate, timezone);
      if (paymentParts.year === currentYear) {
        amount += convertToCNY(payment.amount, sub.currency);
      }
    });
  });
  const monthlyAverage = amount / parts.month;
  return { amount, monthlyAverage };
}
__name(calculateYearlyExpense, "calculateYearlyExpense");
function getRecentPayments(subscriptions, timezone) {
  const now = getCurrentTimeInTimezone(timezone);
  const sevenDaysAgo = new Date(now.getTime() - 7 * MS_PER_DAY);
  const recentPayments = [];
  subscriptions.forEach((sub) => {
    const paymentHistory = sub.paymentHistory || [];
    paymentHistory.forEach((payment) => {
      if (!payment.amount || payment.amount <= 0) return;
      const paymentDate = new Date(payment.date);
      if (paymentDate >= sevenDaysAgo && paymentDate <= now) {
        recentPayments.push({
          name: sub.name,
          amount: payment.amount,
          currency: sub.currency || "CNY",
          // 【核心修改】传递币种给前端显示
          customType: sub.customType,
          paymentDate: payment.date,
          note: payment.note
        });
      }
    });
  });
  return recentPayments.sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate));
}
__name(getRecentPayments, "getRecentPayments");
function getUpcomingRenewals(subscriptions, timezone) {
  const now = getCurrentTimeInTimezone(timezone);
  const sevenDaysLater = new Date(now.getTime() + 7 * MS_PER_DAY);
  return subscriptions.filter((sub) => {
    if (!sub.isActive) return false;
    const renewalDate = new Date(sub.expiryDate);
    return renewalDate >= now && renewalDate <= sevenDaysLater;
  }).map((sub) => {
    const renewalDate = new Date(sub.expiryDate);
    const daysUntilRenewal = Math.ceil((renewalDate - now) / MS_PER_DAY);
    return {
      name: sub.name,
      amount: sub.amount || 0,
      currency: sub.currency || "CNY",
      // 【核心修改】传递币种给前端显示
      customType: sub.customType,
      renewalDate: sub.expiryDate,
      daysUntilRenewal
    };
  }).sort((a, b) => a.daysUntilRenewal - b.daysUntilRenewal);
}
__name(getUpcomingRenewals, "getUpcomingRenewals");
function getExpenseByType(subscriptions, timezone) {
  const now = getCurrentTimeInTimezone(timezone);
  const parts = getTimezoneDateParts(now, timezone);
  const currentYear = parts.year;
  const typeMap = {};
  let total = 0;
  subscriptions.forEach((sub) => {
    const paymentHistory = sub.paymentHistory || [];
    paymentHistory.forEach((payment) => {
      if (!payment.amount || payment.amount <= 0) return;
      const paymentDate = new Date(payment.date);
      const paymentParts = getTimezoneDateParts(paymentDate, timezone);
      if (paymentParts.year === currentYear) {
        const type = sub.customType || "\u672A\u5206\u7C7B";
        const amountCNY = convertToCNY(payment.amount, sub.currency);
        typeMap[type] = (typeMap[type] || 0) + amountCNY;
        total += amountCNY;
      }
    });
  });
  return Object.entries(typeMap).map(([type, amount]) => ({
    type,
    amount,
    percentage: total > 0 ? Math.round(amount / total * 100) : 0
  })).sort((a, b) => b.amount - a.amount);
}
__name(getExpenseByType, "getExpenseByType");
function getExpenseByCategory(subscriptions, timezone) {
  const now = getCurrentTimeInTimezone(timezone);
  const parts = getTimezoneDateParts(now, timezone);
  const currentYear = parts.year;
  const categoryMap = {};
  let total = 0;
  subscriptions.forEach((sub) => {
    const paymentHistory = sub.paymentHistory || [];
    paymentHistory.forEach((payment) => {
      if (!payment.amount || payment.amount <= 0) return;
      const paymentDate = new Date(payment.date);
      const paymentParts = getTimezoneDateParts(paymentDate, timezone);
      if (paymentParts.year === currentYear) {
        const categories = sub.category ? sub.category.split(CATEGORY_SEPARATOR_REGEX).filter((c) => c.trim()) : ["\u672A\u5206\u7C7B"];
        const amountCNY = convertToCNY(payment.amount, sub.currency);
        categories.forEach((category) => {
          const cat = category.trim() || "\u672A\u5206\u7C7B";
          categoryMap[cat] = (categoryMap[cat] || 0) + amountCNY / categories.length;
        });
        total += amountCNY;
      }
    });
  });
  return Object.entries(categoryMap).map(([category, amount]) => ({
    category,
    amount,
    percentage: total > 0 ? Math.round(amount / total * 100) : 0
  })).sort((a, b) => b.amount - a.amount);
}
__name(getExpenseByCategory, "getExpenseByCategory");
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
