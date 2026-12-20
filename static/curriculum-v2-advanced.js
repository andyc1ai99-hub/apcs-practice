(() => {
  const L = (title, what, code, walk, mistakes, practice) => ({ title, what, code, walk, mistakes, practice });
  const C = (title, goal, lessons) => ({ title, goal, lessons });
  const middle = [
    C('第 7 章｜串列的完整使用', '學會把多筆資料讀進串列、走訪、修改、找最大最小與統計。', [
      L('A｜從輸入建立串列', '當一行有很多數字，不要一個一個取變數；用 split 切開、map 轉成整數、list 收集成串列。', 'numbers = list(map(int, input().split()))\nprint(numbers)\nprint(len(numbers))', 'input 讀一整行文字。split 依空白切成多段。map(int, ...) 逐段轉整數。list 把結果保存成可重複使用的串列。', '忘記 list 導致 map 只能走一次；輸入不是空白分隔；以為 print(numbers) 是題目要求格式。', '讀入 n 個成績，輸出總和、平均、最高分與最低分。'),
      L('B｜走訪與累加器', '走訪就是依序處理串列每個元素。累加器是保存目前答案的變數，例如總和、數量或最大值。', 'total = 0\ncount_even = 0\nfor x in numbers:\n    total += x\n    if x % 2 == 0:\n        count_even += 1\nprint(total, count_even)', '每輪只處理一個 x。total 永遠保存目前總和；count_even 只在 x 是偶數時增加。', '把 total 設在迴圈內導致每輪歸零；最大值初始化為 0 而資料可能全負；沒有處理空串列。', '計算負數數量、正數總和與第一個最大值位置。')
    ]),
    C('第 8 章｜字串處理', '把文字拆開、走訪、統計與組合，處理常見 APCS 文字題。', [
      L('A｜索引、切片與不可修改', '字串像排好順序的字元列，但字串本身不能直接改某一格。可讀取索引與切片，若要修改須建立新字串。', 'text = "Python"\nprint(text[0])\nprint(text[1:4])\nprint(text[::-1])', 'text[0] 取第一個字。text[1:4] 取索引 1、2、3。[::-1] 每次倒退一格，因此得到反轉結果。', '切片右界以為包含；空字串取 text[0]；寫 text[0] = "p"。', '輸入文字，輸出第一個字、最後一個字與反轉文字。'),
      L('B｜split、join、strip', 'split 把一段文字切成多段；join 把多段文字接回來；strip 去除行首與行尾的空白。', 'line = "  APCS Python  "\nwords = line.strip().split()\nprint(words)\nprint("-".join(words))', 'strip 先去掉兩側空白。split 把「APCS Python」切成兩個字串。join 用 - 把兩段接起來。', '以為 split() 只切一個空白；join 寫成 words.join；忘記 strip 造成比較失敗。', '讀入一句話，將每個單字首字母轉大寫後用空格接回。')
    ]),
    C('第 9 章｜字典與集合', '了解查表、計數與去重的需求，選對資料結構。', [
      L('A｜字典計數', '字典用「鍵」找到「值」。計數時，鍵是資料本身，值是目前出現次數。', 'count = {}\nfor ch in "banana":\n    count[ch] = count.get(ch, 0) + 1\nprint(count)', '第一次遇到 b，get("b",0) 給 0，再加 1。下一次遇到 a，從已有次數繼續加。', '直接 count[ch] 在第一次就 KeyError；把 key 和 value 顛倒；以為字典保證按字母排序。', '統計每個整數出現次數，找出出現最多的數。'),
      L('B｜集合做去重與快速查找', '集合只保留不重複資料。它適合問「是否曾經看過」或求兩組資料的交集。', 'seen = set()\nfor x in [3, 1, 3, 2, 1]:\n    seen.add(x)\nprint(seen)\nprint(2 in seen)', '重複加入 3 和 1 不會增加元素。in 用來檢查 2 是否存在。', '依賴 set 的輸出順序；將 list 放入 set；需要保留重複資料卻用 set。', '讀入兩份名單，輸出共同的人與只在第一份出現的人。')
    ]),
    C('第 10 章｜排序與自訂規則', '知道排序不是只會 sort，而是先清楚定義比較規則。', [
      L('A｜sort 與 sorted 的差別', 'list.sort() 直接改變原串列；sorted() 回傳一份排序後的新串列。兩者預設由小到大。', 'a = [5, 2, 4]\nb = sorted(a)\na.sort(reverse=True)\nprint(a, b)', 'sorted(a) 保留 a 原樣並得到 b。a.sort(reverse=True) 則直接把 a 改成由大到小。', '排序後還想用原順序卻用 sort；忘記 reverse=True；以為 sorted 回傳 set。', '將成績排序後輸出前三名，但保留原始輸入串列。'),
      L('B｜key 與多條件排序', 'key 告訴 Python 「每筆資料要拿哪個部分來比較」。tuple key 可依序處理多條規則。', 'students = [("Amy", 85), ("Bob", 92), ("Cat", 85)]\nstudents.sort(key=lambda x: (-x[1], x[0]))\nprint(students)', '先看 -x[1]，分數大的負值較小，因此排前面。分數相同時再比較 x[0] 姓名。', '不理解負號代表降冪；lambda 取錯欄位；相同資料未定義第二規則。', '依照總分降冪、姓名升冪、座號升冪排序學生資料。')
    ]),
    C('第 11 章｜函式與模組化', '把大題拆成可測試的小步驟，讓程式更清楚。', [
      L('A｜參數、回傳值與副作用', '參數是函式收到的資料；return 是交回的答案。若函式直接改動外部資料，叫做副作用，要特別小心。', 'def average(values):\n    return sum(values) / len(values)\n\nscores = [80, 90, 70]\nprint(average(scores))', '呼叫 average 時 values 指向 scores。sum/len 計算後，return 把平均交給 print。', '空串列除以 0；函式只 print 不 return；函式名稱和用途不一致。', '寫 three_max、is_palindrome、grade_letter 三個函式。'),
      L('B｜把解題流程寫成 solve', '競賽程式可用 solve 把讀取、處理、輸出集中，方便測試與閱讀。', 'def solve():\n    numbers = list(map(int, input().split()))\n    answer = max(numbers) - min(numbers)\n    print(answer)\n\nsolve()', '先讀資料，再建立答案，最後輸出。當題目變複雜時，可把中間部分再拆成小函式。', '函式太長卻不拆；在函式外使用沒定義的區域變數；忘記呼叫 solve。', '把一題成績統計題拆成 read_scores、analyze、print_report。')
    ])
  ];
  const upper = [
    C('第 12 章｜二維串列與模擬', '將地圖、棋盤與表格轉成列與欄，正確處理狀態與邊界。', [
      L('A｜二維串列怎麼建立', '二維串列是「串列裡面還有串列」。grid[r][c] 表示第 r 列、第 c 欄。', 'rows, cols = 3, 4\ngrid = [[0] * cols for _ in range(rows)]\ngrid[1][2] = 9\nprint(grid)', '外層生成三個不同的列串列。每列有四個 0。修改 grid[1][2] 不會影響其他列。', '使用 [[0]*cols]*rows 導致每列共用；row/col 顛倒；索引越界。', '讀入一張數字地圖，計算所有格子總和。'),
      L('B｜模擬前先列狀態表', '模擬題的關鍵是「現在狀態是什麼」與「每個指令如何改變它」。先用紙筆做表格再寫程式。', 'r, c = 0, 0\nfor command in "RRDL":\n    if command == "R": c += 1\n    elif command == "D": r += 1\n    elif command == "L": c -= 1\nprint(r, c)', '每次只讀一個 command，更新一個座標。用表格記錄舊 r,c、指令、新 r,c。', '忘記某個方向；先改座標後才檢查邊界；狀態太多卻沒有整理。', '模擬機器人在障礙地圖中移動，撞牆時保持原地。')
    ]),
    C('第 13 章｜前綴和與區間問題', '理解預處理：先花一次時間整理資料，換取大量快速查詢。', [
      L('A｜一維前綴和', 'prefix[i] 定義為前 i 個元素的總和。加上 prefix[0]=0 後，任何區間 [l,r] 的和都能 O(1) 求出。', 'a = [2, 4, 1, 3]\nprefix = [0]\nfor x in a:\n    prefix.append(prefix[-1] + x)\nprint(prefix[3] - prefix[1])', 'prefix 變成 [0,2,6,7,10]。索引 1 到 2 的和是 prefix[3]-prefix[1]=5。', '忘記 prefix[0]=0；把 [l,r] 寫成 prefix[r]-prefix[l]；查詢前沒有處理索引基準。', '建立 q 次區間和查詢程式，與暴力算法比對。'),
      L('B｜二維前綴和觀念', '二維前綴和把左上角到每格的總和記下來。矩形和可用加減四個角得到。', 'p[r][c] = grid[r][c] + p[r-1][c] + p[r][c-1] - p[r-1][c-1]', '加入上方與左方，再扣掉被重複加入的左上角。查矩形時採相同的包含排除原理。', '邊界 r=0/c=0 沒處理；扣錯左上角；行列索引混淆。', '先在 3×3 表格手算每個前綴值，再實作矩形查詢。')
    ]),
    C('第 14 章｜堆疊、佇列與 BFS', '依資料進出順序選結構，並用 BFS 解無權最短路徑。', [
      L('A｜堆疊：最後進、最先出', 'stack 像疊盤子。append 放入最上面，pop 拿走最上面；適合括號配對與撤銷操作。', 'stack = []\nfor ch in "(()())":\n    if ch == "(":\n        stack.append(ch)\n    else:\n        stack.pop()\nprint(len(stack) == 0)', '每個左括號暫存。右括號必須配對一個尚未使用的左括號。最後 stack 空才完全配對。', 'stack 空時 pop；只計算數量不管順序；有多種括號卻不記種類。', '檢查 ()[]{} 是否正確配對。'),
      L('B｜佇列與 BFS', 'queue 先進先出。BFS 從起點一層一層向外擴散，因此在每條邊成本相同時，第一次到達就是最短步數。', 'from collections import deque\nq = deque([start])\ndist[start] = 0\nwhile q:\n    u = q.popleft()\n    for v in graph[u]:\n        if dist[v] == -1:\n            dist[v] = dist[u] + 1\n            q.append(v)', '起點距離 0。取出 u 後，把沒看過的鄰居標成 dist[u]+1 並排入隊尾。', '用 list.pop(0) 很慢；重複加入節點；把有權重圖當成 BFS。', '在迷宮找從 S 到 E 的最少步數。')
    ]),
    C('第 15 章｜貪心與二分答案', '判斷局部選擇是否安全，並把單調可行性轉成二分搜尋。', [
      L('A｜貪心需要理由', '貪心每一步選目前看起來最好者，但必須能說明為什麼不會害到最佳答案。活動選擇選最早結束者是一個經典例子。', 'activities.sort(key=lambda x: x[1])\nlast_end = -1\nanswer = 0\nfor start, end in activities:\n    if start >= last_end:\n        answer += 1\n        last_end = end', '結束越早，保留給後面活動的時間越多。可用交換論證證明某個最佳解能替換成這個選擇。', '看到排序就硬套貪心；沒有找反例；沒有處理端點相接是否可以共存。', '找最多不重疊區間，並寫出為什麼選最早結束。'),
      L('B｜二分答案的 possible', '若答案變大時「可行」不會變回不可行，或相反，就存在單調性，可寫 possible(x) 後二分 x。', 'def possible(limit):\n    groups = 1\n    current = 0\n    for x in a:\n        if current + x > limit:\n            groups += 1\n            current = x\n        else:\n            current += x\n    return groups <= k', '先問猜 limit 時能否在 k 組內完成。limit 越大，通常越容易完成；找最小可行 limit。', 'possible 的初值錯；right 不含真正答案；可行性不具單調卻二分。', '將連續工作分成 k 組，使最大組和最小。')
    ]),
    C('第 16 章｜效率與測資', '學會估算 O(n)、O(n log n)、O(n²)，在提交前用邊界資料檢查。', [
      L('A｜複雜度不是程式行數', '複雜度描述資料變大時的工作量。一次完整走訪是 O(n)，排序通常 O(n log n)，兩個完整巢狀迴圈通常 O(n²)。', 'for i in range(n):\n    for j in range(n):\n        work(i, j)', '外層跑 n 次，每次內層又跑 n 次，總工作約 n×n。n 從 1000 變 100000 時差距極大。', '只看最內圈；漏算函式裡的迴圈；以為電腦快所以可以忽略。', '分析線性搜尋、排序後搜尋、雙迴圈配對三種方法。'),
      L('B｜邊界測資是設計的一部分', '好的測資能抓出錯誤假設。每題至少想最小值、最大值、全相同、嚴格遞增、嚴格遞減與答案在邊界。', 'tests = [[], [1], [1, 1, 1], [1, 2, 3], [3, 2, 1]]\nfor t in tests:\n    print(t)', '先問程式在空資料是否合理，再問第一個/最後一個元素是否會越界。', '只跑題目範例；沒有測找不到；沒有測資料最大限制。', '為二分搜尋題設計至少八組測資並寫預期答案。')
    ])
  ];
  const advanced = [
    C('第 17 章｜遞迴：函式呼叫自己', '從停止條件、問題變小與回傳流程開始理解遞迴。', [
      L('A｜遞迴的兩個必要條件', '遞迴函式會呼叫自己，但每次必須讓問題變小，並在最小問題時停止。兩者缺一不可。', 'def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)', 'factorial(3) 等待 factorial(2)。一路到 factorial(0)=1 後，依序回傳 1、1、2、6。', '沒有停止條件；參數不變小；只看向下呼叫卻不理解 return 向上回傳。', '畫出 factorial(4) 的呼叫與回傳表。'),
      L('B｜費氏數列與效率問題', '遞迴寫法很接近數學定義，但若一個狀態重複呼叫多次，工作量會爆炸。費氏數列正是例子。', 'def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)', 'fib(5) 會重複算 fib(3)、fib(2)。這些重複子問題是後面動態規劃要解決的事。', '以為遞迴一定慢；沒有區分單一路徑與分支遞迴；用很大 n 直接呼叫。', '計數 fib(5) 呼叫 fib(1) 幾次，再改用記憶化。')
    ]),
    C('第 18 章｜回溯：選擇、遞迴、撤銷', '理解回溯如何系統化枚舉所有可能，處理子集合、排列與 N 皇后。', [
      L('A｜子集合：選或不選', '每個元素只有兩條路：選入答案或不選。遞迴樹的每個葉節點就是一個子集合。', 'def subsets(i, path):\n    if i == len(nums):\n        print(path[:])\n        return\n    subsets(i + 1, path)\n    path.append(nums[i])\n    subsets(i + 1, path)\n    path.pop()', '第一條遞迴是不選。第二條先 append 再選。pop 讓函式返回後恢復到原本狀態。', '忘記 path[:] 導致輸出被後續修改；忘記 pop；不知道 i 代表目前處理哪個元素。', '列出 [1,2,3] 所有子集合並數量是否為 8。'),
      L('B｜排列與 used', '排列要求每個位置選一個尚未使用的元素。used 陣列記錄哪些元素已放進目前路徑。', 'def perm(path):\n    if len(path) == len(nums):\n        print(path[:]); return\n    for i in range(len(nums)):\n        if used[i]: continue\n        used[i] = True\n        path.append(nums[i])\n        perm(path)\n        path.pop()\n        used[i] = False', '選擇前檢查 used。選擇後標記並遞迴。回來後必須同時 pop 與取消標記。', '只撤銷 path 沒撤銷 used；元素重複；把輸出放在未完成路徑。', '產生 1、2、3 的所有排列，並驗證有 6 個。')
    ]),
    C('第 19 章｜分治與合併排序', '把大問題拆成較小同類問題，了解合併排序 O(n log n) 的來源。', [
      L('A｜分治的三步', '分治有三步：分割、解決、合併。子問題和原問題相同但更小，直到小到可以直接回答。', 'def solve(a):\n    if len(a) <= 1:\n        return a\n    mid = len(a) // 2\n    left = solve(a[:mid])\n    right = solve(a[mid:])\n    return merge(left, right)', '切成左右兩半。遞迴各自排序。最後 merge 把兩個有序結果合成一個。', '子問題沒有變小；漏掉停止條件；merge 沒有保留所有元素。', '用紙筆畫 [5,2,4,1] 的切割樹。'),
      L('B｜雙指標合併', '兩個串列已排序時，只要比較兩個目前最小候選，便能在線性時間完成合併。', 'def merge(a, b):\n    result = []\n    i = j = 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            result.append(a[i]); i += 1\n        else:\n            result.append(b[j]); j += 1\n    return result + a[i:] + b[j:]', '每次一定取較小者，因為它不可能再被另一串列後面的元素超越。結尾加上未用完的一側。', '忘記接尾端；指標不前進造成無限迴圈；比較符號造成不穩定排序。', '手算合併 [1,4,8] 與 [2,3,9]。')
    ]),
    C('第 20 章｜動態規劃', '從重複子問題出發，建立狀態、轉移與初始值。', [
      L('A｜DP 的三個問題', '寫 DP 前一定先回答：dp[i] 代表什麼？dp[i] 如何由更小狀態得到？最小狀態是什麼？', 'dp = [0] * (n + 1)\ndp[0] = 1\nfor i in range(1, n + 1):\n    dp[i] = dp[i - 1]\n    if i >= 2:\n        dp[i] += dp[i - 2]', '此例 dp[i] 是走到第 i 階的方法數。最後一步可能走一階或兩階，因此來自 dp[i-1] 與 dp[i-2]。', '沒有用中文定義狀態；初始值錯；轉移使用還沒算出的值。', '寫出爬樓梯 dp 的表格，算到 n=6。'),
      L('B｜0/1 背包', '每件物品只能選一次。dp[w] 表示容量 w 下的最大價值；容量必須倒著走，避免同一物品被多次選用。', 'dp = [0] * (capacity + 1)\nfor weight, value in items:\n    for w in range(capacity, weight - 1, -1):\n        dp[w] = max(dp[w], dp[w - weight] + value)', '不選物品保留 dp[w]；選物品使用舊的 dp[w-weight]+value。倒序確保舊值來自前一輪物品。', '容量正著走變成完全背包；weight 超過容量未處理；dp 定義不清楚。', '手算三個物品、容量 5 的 0/1 背包表。')
    ]),
    C('第 21 章｜圖論：DFS、BFS、最短路徑', '將關係建成圖，依題意選 DFS、BFS 或 Dijkstra。', [
      L('A｜圖、節點與邊', '圖用節點表示物件、用邊表示關係。道路、朋友、網頁連結、迷宮格子都可轉成圖。', 'graph = [[] for _ in range(n)]\nfor u, v in edges:\n    graph[u].append(v)\n    graph[v].append(u)', '無向邊要加入兩次；有向邊只加入 u→v。鄰接串列適合邊數不太密集的圖。', '把無向圖只加單方向；節點編號 0/1 起點混亂；忘記圖可能不連通。', '建立 5 個人朋友關係圖，列出每個人的朋友。'),
      L('B｜Dijkstra：有權最短路徑', '當每條邊的成本都非負時，Dijkstra 每次確定目前距離最小的未完成節點，再更新鄰居。', 'import heapq\ndist = [float("inf")] * n\ndist[start] = 0\npq = [(0, start)]\nwhile pq:\n    d, u = heapq.heappop(pq)\n    if d != dist[u]: continue\n    for v, w in graph[u]:\n        if d + w < dist[v]:\n            dist[v] = d + w\n            heapq.heappush(pq, (dist[v], v))', 'heap 每次取最小暫定距離。若找到更短路徑，更新 dist 並放入 heap。舊距離之後取出時跳過。', '有負權邊仍使用 Dijkstra；忘記過期檢查；未更新 heap。', '求加權道路網路中起點到所有城市的最短時間。')
    ]),
    C('第 22 章｜樹與考場整合', '理解樹是無環圖，並把演算法選擇、複雜度與測資整合成穩定解題流程。', [
      L('A｜樹的 root、parent 與子樹', '樹選一個根後，每個節點除了根以外都有父節點。DFS 帶 parent 可避免沿邊走回父節點。', 'def dfs(u, parent):\n    size[u] = 1\n    for v in tree[u]:\n        if v == parent:\n            continue\n        dfs(v, u)\n        size[u] += size[v]', '先進入 u，假設子樹大小至少 1。每個孩子完成後，把孩子大小加到 u。', '沒有 parent 導致在無向邊來回；忘記初始化 size；深樹遞迴太深。', '計算每個節點的子樹大小與樹高。'),
      L('B｜從讀題到交卷', '高級題的核心不是背模板，而是穩定地建模、驗證與優化。先正確，再有效率。', 'def solve():\n    # 1. 讀輸入並定義資料\n    # 2. 手算小範例\n    # 3. 選演算法與證明\n    # 4. 實作、測邊界、輸出\n    pass', '先問資料量與限制。再選暴力、排序、DP、圖論或其他策略。最後用最小、最大、特殊結構測試。', '看到關鍵字就套模板；沒有說明狀態；只過範例就提交。', '挑一題歷屆 APCS 題，寫出資料範圍、演算法、複雜度、測資與完整程式。')
    ])
  ];
  window.APCS_CURRICULUM[1].chapters = middle;
  window.APCS_CURRICULUM[2].chapters = upper;
  window.APCS_CURRICULUM[3].chapters = advanced;
})();
