Hiểu bản chất của JS:
JS là single-thread: Single thread có nghĩa là có 1 luồng thực thi code chính. Vì vậy, Event loop của nó được hoạt động như sau:
Call Task (Thực hiện code đồng bộ synchronous)
MicroTask Queues
MacroTask Queues
Diễn tả event loop hoạt động:
Đầu tiên nó sẽ quét từ trên xuống dưới code, call task sẽ được thực hiện ngay, đối với các hàm như promise, async/await, settimeout, setinterval,... những hàm này sẽ được đưa vào microTask queues hoặc macrotask queue sau khi call task thực hiện xong.
Sau khi call task thực hiện xong thì microtask sẽ được ưu tiên thực hiện, khi microtask thực hiện hết thì sẽ đến macrotask. Khi 1 tác vụ của macrotask thực hiện xong thì nó sẽ kiểm tra xem có call task nào mới hay microtask nào mới xuất hiện k, nếu có nó sẽ ưu tiên mấy cái đó trước trước khi tác vụ thứ 2 trong macrotask thực hiện.

Macrotask queue là công việc lớn cần thời gian xử lý riêng (setTimeout, setInterval, setImmediate), I/O, UI rendering, Click, MouseOver callback khi tương tác trình duyệt
Microtask queu là công việc nhỏ cần thực hiện ngay khi tác vụ hiện tại kết thúc, trước khi chuyển sang tác vụ lớn tiếp theo: Promise.then/catch/finally, MutationObserver/queueMicrotask

Closure còn được gọi là hàm nhớ được nơi nó sinh ra, bình thường khi 1 hàm thực hiện xong thì nó sẽ giải phóng bộ nhớ (collection garbage). Nhưng closure lại giúp cho biến cha trong hàm con được giữ lại ngay cả khi hàm thực hiện xong.
VD: Hàm count cha có biến count và có hàm con là increment và deincrement. Hàm con được đưa ra ngoài sử dụng sẽ giữ biến cha liên tục k bị reset. Và tất cả bên ngoài khi sử dụng hàm count này không thể chỉnh sửa trực tiếp biến count của nó mà chỉ được sử dụng hàm con để chỉnh sửa biến. 

Async/Await và promise, 2 cái này khác nhau. Thực chất async/await là syntactic sugar của promise. Nó được viết theo 1 cách khác promise giúp dễ dọc và dễ sử dụng. Thật chất async/await trả về 1 promise.
Async biến 1 hàm thành 1 promise.
Await dùng việc thực thi hàm cho đến khi promise xong nhưng k làm dơ màn hình trình duyệt vì nó đẩy phần còn lại vào microtask queue.
Khi dùng async/await sẽ không làm block UI, do nó được đưa vào hàng đợi để xử lý nên sẽ không bị block UI khi hàm này thực hiện. Nó chỉ tạm dừng hàm đó chứ k tạm dùng call task của luồng thực thi.

Promise là 1 đối tượng đại diện cho giá trị trong tương lai. Có 3 trạng thái: Pending, fulfilled, rejected.

Var, let, const có sự khác nhau. Nói về scope thì var là function scope, còn let và const là block scope {}.
Có nghĩa là nếu khai báo trong if hay for thì var sẽ bị tràn ra ngoài, còn let và const thì khi ra ngoài k ai biết nó là ai.
Hoisting (Lôi lên đầu): Thì var vẫn không bị ảnh hưởng nhưng nó sẽ làm sai kết qủa bởi khi sử dụng trước khi khai báo thì var sẽ chỉ được gán là undefined. Còn let và const sẽ bị ảnh hưởng và lỗi JS do không được khai báo sớm và nằm trong vùng chết(temporal death zone), nó cần phải được khai báo trước khi sử dụng.
Sự khác biệt giữa let và const là let cho phép gái lại, còn const thì không (nhưng object/array thì vẫn sửa dc nội dung bên trong) chỉ là k thay dc cái vỏ bên ngoài.



================
### Full luồng (toàn bộ quy trình)
1. Thực thi call stack (Code đồng bộ)
2. Chạy microtask queue
3. Cập nhật render (giao diện). Sau khi chạy microtask xong thì trình duyệt kiểm tra xem có cần vẽ lại màn hình (UI render) hay không. Đó là lí do tại sao nếu viết code xử lý quá nhiều ở microtask có thể làm trình duyệt bị đơ và không thể sang bước render này được.
4. Thực hiện 1 macrotask. Chạy xong 1 cái macrotask nó lại quay lại bước 2.
5. Lặp lại (Repeat)
    Call Stack (Sync Code) => Microtasks (All) => Render => ONE Macrotask => Back to Microtasks

Việc xử lý hết sạch microtask gọi là: Process to exhaustion (Xử lý đến khi cạn kiệt)
Việc xử lý từng cái macrotask gọi là: One task per loop (Mỗi vòng lặp chỉ 1 task)



===================
### Cơ chế this và arrow function
Hàm bình thường (Regular function): this là người gọi nó. Ai gọi nó thì nó thuộc về người gọi đó (context lúc thực thi)

Arrow function: không có this riêng. Nó mượn this của nơi mà nó sinh ra (lexical scope)

### Nguyên lý của React: Virtual DOM & Reconciliation
DOM thật: Là hàng thật, muốn sửa là phải đập đi xây lại
Virtual DOM: là bản thiết kế trên giấy.
Cơ chế: Khi có sự thay đổi, React sửa trên bản thiết kế trước (Virtual DOM). Sau đó, nó so sánh bản củ và bản mới (Diffing algorithm). Cuối cùng là chỉ ra đúng cái cần sửa và yêu cầu sửa đúng chỗ thật đó (Reconciliation).
Virtual DOM giúp tối ưu hiệu năng vì thao tác trên đối tượng JS luôn nhanh hơn thao tác trên giao diện thật.

### Nguyên lý làm việc của Browser (Critical Rendering Path)
Luồng đi:
1. HTML -> DOM (cấu trúc xương)
2. CSS -> CSSOM (vẻ bên ngoài)
3. DOM + CSSOM = Render Tree (Những thứ thực sự sẽ hiển thị)
4. Layout: Tính toán vị trí, kích thước từng phần tử
5. Paint: Tô màu, vẽ hình ảnh.
Ứng dụng: Tại sao nên đặt CSS ở đầu thẻ head và JS cuối thẻ body. Để trình duyệt xây xong cái xương và vỏ trước khi bị chặn bởi việc thực thi JS.

### Prototype & Prototypical Inheritance (Cha truyền con nối)
- Mỗi 1 Object có 1 "Ông tổ" Prototype
- Khi gọi 1 thuộc tính mà Object k có, nó sẽ tìm lên "ông tổ" của nó. Nếu ông tổ k có thì nó gọi tiếp lên tìm ông cố. Chuỗi này dc gọi là Prototype Chain
VD: Tại sao mỗi array đều có hàm map. Vì map nằm trong Array.prototype


### Nhóm javascript cốt lỗi
1. Pass by Value & pass by reference (Tham trị và tham chiếu):
- Tham trị (Primitive types: String, Number, boolean,...): Copy là tạo ra 1 bản sao hoàn toàn mới. Sửa bản sao không ảnh hưởng bản chính
- Tham chiếu (Object, Array, Function): Copy thực chất chỉ là copy cái địa chỉ nhà. Hai biến cùng trỏ vào 1 địa chỉ. Sửa bên này là bên kia cũng sửa theo.
Ứng dụng: Tại sao trong React phải dùng [...arr] để update state? Vì để tạo ra 1 địa chỉ mới, react mới nhận ra sự thay đổi để render lại.

2. Equality (== vs ===)
== (Loose equality): So sánh giá trị sua khi đã cố gắng ép kiểu (type coercion)
=== (strict equality): So sánh cả về giá trị và kiểu dữ liệu

3. Callback - Promise - Async/Await:
Callback: truyền hàm vào hàm. Nhược điểm: dễ bị callback hell
Promise: Tránh lồng nhau bằng cách then catch
Async/await: Viết code bất đồng bộ mượt như đồng bộ

### Nhóm React Cốt lõi
1. Component Lifecycle (Vòng đời)
- Mounting (Chào đời): Component lần đầu xuất hiện trên màn hình (useEffect với mảng rỗng)
- Updating (trưởng thành): Khi props, state thay đổi (UseEffect với dependency)
- Unmounting (Biến mất): Component bị xoá khỏi màn hình (hàm return trong useEffect)

2. State vs props (Dữ liệu bên ngoài & bên trong)
Props: là cha truyền xuống con. Chỉ đọc không sửa.
State: là tài sản riêng của component. Tự mình quản lý và thay đổi dc.

3. Pure Component & Memoization (Tối ưu hiện năng)
- Cha render thì con cũng render theo dù con chẳng thay đổi gì cả.
- React.memo: Bọc component con lại, nó chỉ render nếu props của nó thật sự thay đổi.
- useMemo: Ghi nhớ kết quả mỗi 1 phép tính toán nặng.
- useCallback: Ghi nhớ định nghĩa của 1 hàm (để không tạo hàm mới mỗi lần render)

4. Rules of hooks:
- Chỉ gọi hook ở cấp cao nhất (k để trong if, for hay hàm lồng nhau)
- Chỉ gọi hook trong function component hoặc custom hook
Vì: React dựa vào thứ tự gọi các hook để quản lý dữ liệu. Nếu để trong if, thứ tự bị đảo lộn, React sẽ không chạy dc.

One-way data flow: Dữ liệu từ cha xuống con (dễ debug)
Immutability: không sửa trực tiếp state, luôn tạo bản sao mới
















### REACT
1. Trigger re-render:
Nó là gì: Quá trình react gọi lại hàm component để tính toán xem giao diện cần thay đổi gì
Tại sao: Để đồng bộ dữ liệu (state) với giao diện (UI)
Flow: State, Props, Context, Force Update thay đổi

2. Reconciliation & Diffing:
Nó là gì: Là thuật toán so sánh lại 2 cây Virtual DOM (cũ và mới)
Tại sao: Để tìm ra phần nhỏ nhất cần cập nhật thay vì vẽ lại cả trang (giúp tăng hiệu năng)
Flow: React so sánh từ trên xuống dưới => 
    - Nếu type (div, span) khác nhau => Xoá cũ xây mới
    - Nếu type giống nhau => Cập nhật Attribute hoặc text bị thay đổi

3. Lifting State Up:
Nó là gì: Di chuyển state từ con lên cha chung
Tại sao: Khi hai component anh em cùng dùng chung 1 dữ liệu và đồng bộ nhau.
Flow: State nằm ở cha => truyền xuống con 1 và con 2 qua props => Con 1 gọi hàm của Cha để đổi state => Con 2 nhận dc giá trị mới.

4. Side Effects
Nó là gì: Những hành động nằm ngoài việc tính toán giao diện (call API, subcrible sự kiện, đổi tiêu đề trang)
Tại sao: Để tương tác với thế giới bên ngoài mà k làm gián đoạn quá trình render
Flow: Render xong => useEffect chạy => thực hiện side effects => (Optional) Cleanup function chạy khi component bị huỷ

5. Memoization
Nó là gì: Lưu lại kết quả của lần tính toán trước.
Tại sao: Tránh việc tính toán lại hoặc render lại vô ích (Tối ưu performance)
Keyword liên quan: React.memo (cho component), useMemo (cho giá trị), useCallback (cho hàm)

### Javascript
1. Execution Context:
Nó là gì: 1 môi trường mà code JS dc chạy trong đó (global or function)
Tại sao: Để js biết biến nào, hàm nào đang khả dụng.
Flow: Tạo Context (Hoisting biến/ hàm) => Thực thi code từng dòng.

2. Closure:
Nó là gì: Hàm con ghi nhớ phạm vi của hàm cha.
Tại sao: Để bảo mật dữ liệu (private variable) hoặc lưu trạng thái mà không cần biến toàn cục.
Flow: Hàm cha chạy xong => biến của nó k bị xoá vì hàm con vẫn đang chờ để tham chiếu tới.

3. Event Loop:
Nó là gì: Cơ chế điều phối việc chạy code đồng bộ và bất đồng bộ
Tại sao: Vì JS đơn luồng (single thread), cần event loop để không bị treo khi xử lý tác vụ nặng.
Flow: Call Stack sạch => Microtask queue (promise) => macrotask queue (settimeout)

4. Hoisting:
Nó là gì: JS đưa các khai báo biến/hàm lên trên cùng của phạm vi trước khi chạy.
Tại sao: Do cách trình duyệt biên dịch code.
Flow: var được đưa lên với giá trị undefined. Let/const được đưa lên nhưng nằm trong vùng chết (temporal death zone) => báo lỗi nếu dùng trước.

5. Prototype & Inheritance
Nó là gì: Cơ chế object này mượn thuộc tính/phương thức của object kia.
Tại sao: Để tái sử dụng code và tiết kiệm bộ nhớ.
Flow: Tìm ở bản thân => không thấy thì tìm ở proto (cha) => cho đến khi null.

### Hiệu năng & Trình duyệt
1. Critical Rendering Path:
Nó là gì: Các bước mà trình duyệt vẽ thực hiện đến biến HTML/CSS/JS thành pixel trên màn hình.
Tại sao: Để biết cách tối ưu tốc độ load trang (lighthouse score)
Flow: DOM => CSSOM => render tree => layout => paint

2. Memory Leak:
Nó là gì: Dữ liệu không còn dùng nữa nhưng vẫn bị chiếm chỗ trong RAM.
Tại sao: Do quên xoá Event Listener, quên clear interval hoặc closure giữ biến quá lâu.
Flow: RAM tăng dần => ứng dụng lag => crash trình duyệt.

### SPA - SSR - SSG
1. SPA (Single Page Application)
Cái gì: Là trang web khi chuyển trang nó k hề tải lại toàn bộ file HTML.React mặc định là SPA
Tại sao: trải nghiệm mượt mà như app điện thoại, chuyển trang cực nhanh sau khi đã tải xong lần đầu.
Flow: trình duyệt tải 1 file HTML trống + 1 file JS "to bự" -> JS chạy và tự vẽ giao diện lên màn hình (Client-Side Rendering) -> Khi bấm chuyển trang, JS chỉ xoá phần cũ, vẽ phần mới vào.

2. SSR (Server-Side Rendering - Vẽ tại Server)
Cái gì: Server sẽ chuẩn bị sẵn file HTML hoàn chỉnh có đầy đủ nội dung (chứa cả dữ liệu từ database) rồi mới gửi về cho trình duyệt.
Tại sao: Tốt cho SEO (google thấy nội dung ngay) và giúp trang hiện lên nhanh hơn trên các thiết bị yếu.
Flow: Người dùng vào web -> Server nhận yêu cầu -> Server gọi API/Database -> Server đổ dữ liệu vào HTML -> trình duyệt nhận HTML và hiển thị ngay lập tức. Sau đó JS "nhảy vào' để bắt sự kiện (gọi là Hyration).

3. SSG (Static Site Generation - Tạo trang tĩnh)
Cái gì: Trang web được vẽ sẵn thành các file HTML tĩnh ngay từ lúc bạn Build code (trước khi upload lên server).
Tại sao: Tốc độ nhanh nhất vì server không cần tính toán gì cả, chỉ việc quăng file có sẵn ra. Cực kỳ bảo mật và rẻ.
Flow: Chạy lệnh build => máy quét hết dữ liệu => Tạo ra hàng ngàn bản HTML sẵn => Upload lên hosting => Người dùng vào là có file dùng ngay.

4. Hydration (Quá trình hoá lỏng)
Cái gì: Là quá trình React "hồi sinh" file html tĩnh thành 1 trang web có thể tương tác dc.
Tại sao: HTML từ SSR/SSG gửi về chỉ là "xác" (Nhìn dc nhưng bấm k ăn). Hydration là lúc gắn "linh hồn" js/event listener vào cái xác đó.
Flow: HTML hiện lên (User thấy) => JS tải về => React quét qua HTML => gắn các sự kiện onclick, onChange vào đúng chỗ -> trang web hoạt động bình thường.

5. PWA (Progressive Web App)
Cái gì: Web nhưng có thể cài đặt như app, chạy dc offline và gửi dc thông báo (push notification)
Tại sao: Tăng trải nghiệm người dùng, hoạt động tốt ở nơi mạng yếu.
Flow: Trình đăng ký 1 service worker => service worker chạy ngầm, đánh chặn các yêu cầu mạng => Nếu có mạng thì lấy mới, k có mạng thì lấy từ cache storage để hiển thị.

Keyword,Thời điểm vẽ (Render),Ưu điểm lớn nhất,Nhược điểm
SPA,Tại trình duyệt (Client),"Mượt, tốn ít tài nguyên Server.","SEO kém, lần đầu load chậm."
SSR,Tại Server (khi có request),"SEO cực tốt, máy yếu vẫn xem được.",Server tốn nhiều sức xử lý.
SSG,Lúc Build code,"Tốc độ bàn thờ, cực rẻ.",Dữ liệu bị cũ (muốn mới phải Build lại).
PWA,Tại Client + Cache,"Chạy offline, cài đặt như App.",Tốn bộ nhớ thiết bị để lưu cache.


Bắt đầu từ version 16 của react thì quá trình reconciliation dc thực hiện bởi 1 bộ máy gọi là React Fiber.
Trước Fiber: React so sánh cây DOM theo kiểu "đã làm là làm 1 lèo" nếu cây quá lớn => đứng giao diện.
với Fiber: React chia nhỏ quá trình so sánh ra, làm 1 ít rồi dừng cho quá trình vẽ (Paint) để người dùng k thấy lag, sau đó lại làm tiếp.

Câu thần chú:
Render: Là việc react tính toán trên giấy (virtual DOM)
Reconciliation (diffing): Tìm điểm khác nhau giữa 2 bản virtual DOM
commit: mang kết quả ra sửa lại DOM thật
browser: vẽ hoặc sửa lại chỗ đã sửa (layout/paint)



### Test Knowledges
Sửa các lỗi nói:
- Virtual DOM: không nói đổi text, content. Nói: react sẽ tính toán bảng cập nhật tối ưu nhất (patch) chỉ tác động vào những thuộc tính hoặc node thực sự thay đổi trên DOM thật.
Fiber:
Fiber không dừng hẳn việc vẽ paint. Thực tế là nó nhường quyền (yield) cho trình duyệt để trình duyệt có thể thực hiện Paint hoặc xử lý Event.
Giai đoạn: Nó chỉ dừng ở giai đoạn Render (tính toán), còn giai đoạn commit (vẽ lên DOM thật) thì vẫn chạy 1 lèo để tránh giao diện bị rác.
Câu 8: Rules of Hooks
Vì react lưu trữ các hook trong 1 mảng (hoặc linked list) theo đúng thứ tự mà chúng dc gọi. Nếu đặt trong if ở lần render sau điều kiện thay đổi, thứ tự bị lệch (vd hook 2 nhảy lên vị trí 1), react sẽ lấy nhầm dữ liệu của hook này gán cho hook kia.
Câu 9: useMemo và useCallback mà làm chậm thì nói về chi phí là: Chi phí tính toán để so sánh (Overhead).
React phải đi so sánh mảng dependencies ở mỗi lần render đôi khi còn tốn kém hơn là việc tạo lại 1 cái hàm đơn giản. Nên là nếu hàm/giá trị k nặng thì k nên xài.

Câu 10: Dùng SSR vs SSG cho dashboard
Thường thì dùng SSR (để lấy data mới nhất) hoặc SPA/CSR kết hợp với SWR (Stale while revalidate) hoặc react query.

SWR:
Stale: Khi vào 1 trang, nó sẽ hiển thị dữ liệu cũ trong cache ra màn hình.
While: Trong lúc người xem đang xem dữ liệu cũ
REvalidate: Nó sẽ fetch lấy dữ liệu mới và lưu vào cache, sau đó nó sẽ tự động cập nhật lại giao diện.


useEffect & useLayoutEffect:
userEffect (bất đồng bộ - asynchronouns)
1. React tính toán (render)
2. Cập nhật DOM thật (commit)
3. Trình duyệt vẽ giao diện lên màn hình (Paint)
4. UseEffect mới bắt đầu chạy.
Tại sao: Để không ngăn cản người dùng nhìn thấy giao diện. Vì call API hay Event thường mất thời gian, nên cứ để người dùng thấy cái khung trang web trước

useLayoutEffect (đồng bộ - synchronouns):
1. React tính toán (render)
2. Cập nhật DOM thật (commit)
3. useLayoutEffect chạy ngay lập tức
4. Trình duyệt bắt đầu vẽ giao diện (paint)
Tại sao: Vì nó chạy trước khi trình duyệt vẽ, nên nếu thay đổi giao diện trong hàm này, người dùng sẽ không thấy hiện tượng nháy.
VD: nếu có 1 tooltip, nếu dùng useEffect thì tooltip có thể hiện ở góc trái rồi mới nhảy sang phải (người dùng sẽ thấy nó giật 1 cái). Nếu dùng useLayoutEffect thì nó sẽ nằm ngay đúng chỗ khi vừa xuất hiện.

=============================
1. useRef vs useState (Lưu trữ im lặng vs Lưu trữ ồn ào)
- useState: Khi giá trị thay đổi -> Kích hoạt re-render. Dùng khi dữ liệu đó cần hiển thị lên UI
- useRef: Khi giá trị thay đổi -> Không re-render. Dùng khi lưu 1 giá trị qua các lần render nhưng k muốn vẽ lại giao diện.
Ứng dụng: Lưu ID của setInterval, lưu giá trị cũ của Props (Previous props) hoặc truy cập trực tiếp vào DOM node.

2. useContext vs Zustand/Redux (Dòng ống dẫn vs Kho lưu trữ)
- useContext: là 1 phương thức vận chuyển dữ liệu (Dependency Injection). Bản thân nó k có logic để cập nhật hay tối ưu. Nếu giá trị Context đổi, tất cả các component tiêu thụ (useContext) đều bị render lại.
- Zustand/Redux: là hệ thống quản lý state hoàn chỉnh. Nó có cơ chế "Selector" cực thông minh, chỉ những component nào dùng đúng mẫu dữ liệu bị thay đổi thì mới render lại.

3. useDeferredValue: Bản sao lề mề
Nó là: Giống useTransition nhưng dành cho giá trị (Value) thay vì hành động (Action)
Flow:
    - Đưa 1 giá trị nặng. VD textSearch. Nó sẽ tạo ra 1 "bản sao trì hoãn"
        - textSearch thay đổi -> UI cập nhật ô Input ngay
        - deferredText sẽ đợi 1 tí (khi trình duyệt rảnh) mới cập nhật giá trị mới.
Ứng dụng: Dùng deferredText để render danh sách kết quả. Kết quả là ô Input thì mượt, còn danh sách thì lững thững theo sau, không làm đơ máy.

4. useTransition: Làn đường ưu tiên thấp
Nó là: Dùng để đánh dấu 1 thay đổi State là không gấp.
VD: Có 1 ô search. Khi gõ chữ:
    - Chữ hiện trong ô Input (cực gấp - ưu tiên cao)
    - Danh sách 1k kết quả tìm kiếm bên dưới hiện ra (K gấp - Ưu tiên thấp)
Flow:
    - Bộc lệnh setList vào trong startTransition.
    - React sẽ render cái Input trước để người dùng thấy mượt.
    - Sau đó nó mới âm thầm render cái danh sách. Nếu đang render danh sách mà người dùng gõ tiếp. Fiber sẽ huỷ bỏ lượt render danh sách cũ để làm cái mới ngay.

5. useReducer: Bộ não trung tâm
- Nó là: 1 cách quản lý State phức tạp thay cho useState. thay vì có nhiều hàm setCount, setName, setAddress, thì chỉ có 1 nơi duy nhất để xử lý mọi thay đổi.
Tại sao: Khi state là 1 Object lớn, có nhiều thuộc tính liên quan đến nhau. VD: Giỏ hàng (thêm, bớt, áp mã giảm, tính ship). Nếu dùng useState lẻ tẻ sẽ rất loạn logic.
Flow:
    - Gửi 1 action. VD: {type: 'ADD_ITEM', payload: item}
    - Hàm Reducer nhận Action đó, xem nó là gì, tính toán ra State mới.
    - React cập nhật state và re-render

6. useSyncExternalStore: "Cầu nối thế giới bên ngoài"
Nó là: 1 Hook giúp React lắng nghe các kho dữ liệu không nằm trong React. VD: localStorage, kích thước cửa sổ trình duyệt window.innerWidth, hoặc các thư viện quản lý state ngoài như Zustand/Redux.
Tại sao: Trước đây, khi dữ liệu ngoài thay đổi, react đôi khi bị hiện tượng Tearing (phần trên trang web hiện dữ liệu cũ, phần dưới mới). Hook này đảm bảo mọi thứ luôn đồng bộ (Sync)
Flow: Đưa cho nó 1 hàm để đăng ký theo dõi dữ liệu ngoài. Khi dữ liệu thay đổi, nó báo cho React để re-render 1 cách an toàn nhất.



### Nhóm trigger re-render
useState (gọi updater), 
usereducer (gọi hàm dispatch), 
useSyncExternalStore (khi dữ liệu bên ngoài thay đổi)
Thay đổi props từ cha xuống
thay đổi giá trị trong Context

useCallback, useMemo thì ngăn không re-render

useLayoutEffect thì có gây ra re-render và còn đắt hơn nếu bên trong nó gọi setState => bị render 2 lần


Structure & Architecture:
Structure (Cấu trúc): Là cách đặt tên folder, chia file components, hooks, utils. Giúp dự án gọn gàng.
Architecture (Kiến trúc): Là tư duy về luồng dữ liệu và sự phụ thuộc. VD: Làm sao để logic API không dính chặt vào UI (để sau này đổi API khác không phải sửa UI). 

Luồng redux:
Component -> Dispatch -> Action -> Reducer -> State mới -> Store -> Component re-render

. So sánh bản chất (Kiểu hiểu)Đặc điểmuseDebounce (Chiến thuật trì hoãn)useTransition (Chiến thuật ưu tiên)Cơ chếĐợi bạn ngừng thao tác một khoảng thời gian ($x$ ms) rồi mới làm.Làm ngay lập tức nhưng làm ở làn đường ưu tiên thấp.Mục đíchGiảm số lần thực hiện một hành động (ví dụ: bớt gọi API).Giữ cho giao diện chính (Input) luôn mượt mà trong khi đang render cái nặng.Vị trí xử lýNgăn chặn việc bắt đầu công việc quá sớm.Ngắt quãng công việc đang làm nếu có thứ khác quan trọng hơn.