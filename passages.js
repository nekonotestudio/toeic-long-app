// passages.js — TOEIC Part 7 シングルパッセージ集
// type: single（1文書）/ double（2文書）/ triple（3文書）
// 各セットに日本語訳(translation)と複数設問(questions)を持つ

const PASSAGES = [
{
  type:"single", genre:"email", genreLabel:"Eメール",
  passages:[{
    title:"Re: Your Membership Renewal",
    meta:"From: Greenfield Fitness Club",
    body:`<div class="email-header"><div><b>From:</b> membership@greenfieldfit.com</div><div><b>To:</b> Laura Bennett</div><div><b>Date:</b> March 3</div><div><b>Subject:</b> Your Membership Renewal</div></div>
<p>Dear Ms. Bennett,</p>
<p>Thank you for being a valued member of Greenfield Fitness Club for the past two years. Our records indicate that your annual membership will expire on <b>March 31</b>.</p>
<p>To continue enjoying our facilities without interruption, please renew before the expiration date. As a returning member, you are eligible for a <b>15% loyalty discount</b> if you renew online by March 20. After this date, the standard rate will apply.</p>
<p>This year, we have added a heated indoor pool and extended our weekend hours. We have also introduced free group classes for all members, including yoga and spinning.</p>
<p>If you have any questions, please reply to this email or visit the front desk. We look forward to seeing you again.</p>
<p>Best regards,<br>Greenfield Membership Team</p>`
  }],
  wordCount:150,
  translation:`ベネット様

過去2年間、グリーンフィールド・フィットネスクラブの大切な会員でいてくださり、ありがとうございます。記録によりますと、お客様の年間会員資格は3月31日に期限が切れます。

中断なく施設をご利用いただくため、期限前の更新をお願いいたします。継続会員として、3月20日までにオンラインで更新されると15%の継続割引が適用されます。この日を過ぎると通常料金となります。

今年は温水室内プールを新設し、週末の営業時間も延長しました。また、ヨガやスピニングを含む無料グループクラスも全会員向けに導入しました。

ご質問があれば、このメールに返信いただくか、フロントデスクへお越しください。またお会いできるのを楽しみにしております。

グリーンフィールド会員チーム`,
  questions:[
    {q:"Why was this email sent?",options:["To announce a price increase","To remind a member to renew","To advertise a new club location","To cancel a membership"],answer:1,explanation:"会員資格の期限が近いことを知らせ、更新を促すメールです（renew before the expiration date）。"},
    {q:"What must Ms. Bennett do to receive the discount?",options:["Visit the front desk","Renew online by March 20","Refer a friend","Pay in cash"],answer:1,explanation:"「renew online by March 20」で15%割引が適用されます。"},
    {q:"What is NOT mentioned as a new feature?",options:["A heated indoor pool","Extended weekend hours","Free group classes","A new parking lot"],answer:3,explanation:"プール・週末延長・無料クラスは記載がありますが、駐車場は触れられていません。"}
  ]
},
{
  type:"single", genre:"notice", genreLabel:"お知らせ",
  passages:[{
    title:"Library Renovation Notice",
    meta:"Westbrook Public Library",
    body:`<div class="notice-box"><div class="notice-title">NOTICE OF TEMPORARY CLOSURE</div>
<p>The Westbrook Public Library will undergo major renovations to improve accessibility and expand the children's reading area.</p></div>
<p><b>Closure period:</b> April 5 – May 18</p>
<p>During this period, the main building will be completely closed. However, the following services will remain available:</p>
<div class="bullet">Online book borrowing through our website</div>
<div class="bullet">The mobile library van, parked at City Hall every Tuesday and Friday, 10 AM–4 PM</div>
<div class="bullet">Returns accepted at the outdoor drop box near the south entrance</div>
<p>All books currently on loan will have their due dates automatically extended to May 25. No late fees will be charged during the closure.</p>
<p>We apologize for any inconvenience and thank you for your patience. The renovated library will reopen on <b>May 19</b> with a special community event.</p>`
  }],
  wordCount:140,
  translation:`臨時休館のお知らせ

ウェストブルック公共図書館は、バリアフリー化と児童読書スペース拡張のため、大規模改修を行います。

休館期間：4月5日〜5月18日

この期間中、本館は完全閉鎖となります。ただし、以下のサービスは引き続きご利用いただけます：
・ウェブサイトを通じたオンライン貸出
・移動図書館車（毎週火・金、午前10時〜午後4時、市役所前に駐車）
・南口付近の屋外返却ボックスでの返却受付

現在貸出中の書籍はすべて、返却期限が自動的に5月25日まで延長されます。休館中の延滞料金は発生しません。

ご不便をおかけしますが、ご理解に感謝いたします。改修後の図書館は5月19日に特別な地域イベントとともに再開します。`,
  questions:[
    {q:"What is the main purpose of the notice?",options:["To announce new library hours","To inform patrons about a temporary closure","To promote a reading contest","To request donations"],answer:1,explanation:"改修工事による臨時休館を知らせる告知です。"},
    {q:"Where can patrons return books during the closure?",options:["At City Hall","At the mobile library van","At the outdoor drop box","By mail"],answer:2,explanation:"「Returns accepted at the outdoor drop box near the south entrance」とあります。"},
    {q:"What will happen to currently borrowed books?",options:["They must be returned by April 5","Their due dates will be extended to May 25","They will incur a late fee","They must be renewed online"],answer:1,explanation:"貸出中の書籍は期限が5月25日まで自動延長されます。"}
  ]
},
{
  type:"single", genre:"article", genreLabel:"記事",
  passages:[{
    title:"Local Bakery Expands to Second Location",
    meta:"Riverside Business Journal",
    body:`<p>RIVERSIDE — Sunrise Bakery, a beloved family-owned business that opened twelve years ago, announced this week that it will open a second location in the downtown shopping district this summer.</p>
<p>Founded by Maria and Tom Alvarez, the bakery built its reputation on traditional sourdough bread and handmade pastries. "We never expected to grow this much," said Maria Alvarez. "Our customers kept asking us to open somewhere closer to their offices, so we finally decided to take the leap."</p>
<p>The new branch, located on Maple Street, will feature an expanded seating area and a coffee bar — a first for the company. The original location on Elm Avenue will continue operating as usual.</p>
<p>The expansion is expected to create around fifteen new jobs. The Alvarez family said they plan to hire locally and will begin accepting applications next month. A grand opening celebration is planned for July, with free samples and live music.</p>`
  }],
  wordCount:155,
  translation:`リバーサイド発 — 12年前に開業した地元で愛される家族経営の店、サンライズ・ベーカリーが今週、この夏にダウンタウンの商業地区に2号店を開くと発表した。

マリアとトム・アルバレス夫妻によって創業されたこのベーカリーは、伝統的なサワードウブレッドと手作りペストリーで評判を築いてきた。「こんなに成長するとは思っていませんでした」とマリア・アルバレスは語る。「お客様からオフィスの近くに出店してほしいと言われ続け、ついに思い切ることにしました」

メイプル通りにある新店舗は、座席スペースを拡張し、同社初となるコーヒーバーを備える。エルム通りの本店はこれまで通り営業を続ける。

この出店により約15の新規雇用が生まれる見込みだ。アルバレス一家は地元で採用する予定で、来月から応募の受付を開始する。7月にはグランドオープンの祝賀イベントが予定されており、無料試食とライブ音楽が行われる。`,
  questions:[
    {q:"What is the article mainly about?",options:["A bakery closing down","A bakery opening a new branch","A new recipe contest","A change in ownership"],answer:1,explanation:"ベーカリーの2号店出店が記事の主題です。"},
    {q:"What is new about the second location?",options:["It will sell sourdough bread","It will have a coffee bar","It will be family-owned","It will close on weekends"],answer:1,explanation:"「a coffee bar — a first for the company」で同社初の試みです。"},
    {q:"When will the company start accepting job applications?",options:["This week","Next month","In July","This summer"],answer:1,explanation:"「will begin accepting applications next month」とあります。"}
  ]
},
{
  type:"single", genre:"chat", genreLabel:"チャット",
  passages:[{
    title:"Team Chat — Project Deadline",
    meta:"Online Message Thread",
    body:`<div class="chat">
<div class="chat-msg"><span class="chat-name">Kevin Park (9:02 AM):</span> Hi everyone, quick update. The client moved our presentation up to this Thursday instead of next Monday.</div>
<div class="chat-msg"><span class="chat-name">Dana Liu (9:04 AM):</span> Thursday? That's only two days away. Is the design section ready?</div>
<div class="chat-msg"><span class="chat-name">Kevin Park (9:05 AM):</span> Mostly. I still need the final sales figures from you, Dana.</div>
<div class="chat-msg"><span class="chat-name">Dana Liu (9:06 AM):</span> I can send those by end of day. What about the printed handouts?</div>
<div class="chat-msg"><span class="chat-name">Marco Reyes (9:08 AM):</span> I'll handle the printing. Just get me the final file by Wednesday noon and I'll have copies ready Thursday morning.</div>
<div class="chat-msg"><span class="chat-name">Kevin Park (9:09 AM):</span> Perfect. Let's aim to finish everything by Wednesday afternoon then. Thanks both!</div>
</div>`
  }],
  wordCount:130,
  translation:`チームチャット — プロジェクト締切

ケビン・パーク（午前9:02）：皆さん、簡単な連絡です。クライアントがプレゼンを来週月曜から今週木曜に前倒ししました。

デイナ・リュー（午前9:04）：木曜？あと2日しかないですね。デザインのセクションは準備できていますか？

ケビン・パーク（午前9:05）：ほぼできています。デイナ、あなたからの最終売上数値がまだ必要です。

デイナ・リュー（午前9:06）：今日中に送れます。印刷の配布資料はどうしますか？

マルコ・レイズ（午前9:08）：印刷は私がやります。水曜の正午までに最終ファイルをくれれば、木曜の朝にコピーを用意します。

ケビン・パーク（午前9:09）：完璧です。では水曜の午後までにすべて終わらせることを目標にしましょう。お二人ともありがとう！`,
  questions:[
    {q:"Why did Kevin send the first message?",options:["To cancel the presentation","To inform the team of a schedule change","To request a day off","To complain about the client"],answer:1,explanation:"プレゼンが木曜に前倒しされたことをチームに伝えるためです。"},
    {q:"At 9:08 AM, what does Marco mean when he writes \"I'll handle the printing\"?",options:["He will design the slides","He will take responsibility for printing the handouts","He will contact the client","He will cancel the order"],answer:1,explanation:"印刷を自分が担当すると申し出ています。"},
    {q:"What does Dana agree to do?",options:["Print the handouts","Send the final sales figures","Reschedule the meeting","Design the presentation"],answer:1,explanation:"「I can send those by end of day」で売上数値を送ると同意しています。"}
  ]
},
{
  type:"single", genre:"ad", genreLabel:"広告",
  passages:[{
    title:"Now Hiring: Hotel Front Desk Staff",
    meta:"Harborview Grand Hotel",
    body:`<div class="flyer-center"><div class="flyer-big">JOIN OUR TEAM</div></div>
<p>Harborview Grand Hotel, a four-star waterfront hotel, is seeking enthusiastic <b>Front Desk Associates</b> to join our growing team.</p>
<p><b>Responsibilities:</b></p>
<div class="bullet">Greeting and checking in guests</div>
<div class="bullet">Handling reservations and inquiries by phone and email</div>
<div class="bullet">Coordinating with housekeeping and concierge staff</div>
<p><b>Requirements:</b></p>
<div class="bullet">Previous customer service experience preferred</div>
<div class="bullet">Ability to work flexible shifts, including weekends</div>
<div class="bullet">Fluency in a second language is a plus</div>
<p>We offer competitive pay, health benefits, and discounted stays at partner hotels worldwide. Full training is provided.</p>
<p>To apply, send your resume to <b>careers@harborviewgrand.com</b> by April 30. Interviews will be held in early May.</p>`
  }],
  wordCount:140,
  translation:`私たちのチームに加わりませんか

4つ星のウォーターフロントホテル、ハーバービュー・グランドホテルでは、成長中のチームに加わる熱意あるフロントデスク・アソシエイトを募集しています。

職務内容：
・お客様のお出迎えとチェックイン
・電話とメールでの予約・問い合わせ対応
・ハウスキーピングおよびコンシェルジュスタッフとの連携

応募条件：
・接客経験者優遇
・週末を含む柔軟なシフト勤務が可能なこと
・第二言語が堪能だと尚可

競争力のある給与、健康保険、世界中の提携ホテルでの割引宿泊を提供します。研修制度も充実しています。

応募は4月30日までに履歴書をcareers@harborviewgrand.comへお送りください。面接は5月初旬に実施します。`,
  questions:[
    {q:"What position is being advertised?",options:["Housekeeping staff","Front desk associate","Hotel manager","Restaurant server"],answer:1,explanation:"「Front Desk Associates」の募集広告です。"},
    {q:"What is listed as a preferred qualification?",options:["A college degree","Previous customer service experience","Ten years of experience","A driver's license"],answer:1,explanation:"「Previous customer service experience preferred」とあります。"},
    {q:"What benefit is offered to employees?",options:["Free meals","A company car","Discounted stays at partner hotels","Stock options"],answer:2,explanation:"「discounted stays at partner hotels worldwide」が福利厚生として挙げられています。"}
  ]
},
{
  type:"single", genre:"email", genreLabel:"Eメール",
  passages:[{
    title:"Order Delay Notification",
    meta:"From: Pinewood Furniture",
    body:`<div class="email-header"><div><b>From:</b> support@pinewoodfurniture.com</div><div><b>To:</b> Daniel Cho</div><div><b>Subject:</b> Update on Order #PW-7741</div></div>
<p>Dear Mr. Cho,</p>
<p>Thank you for your recent order of the Oakridge dining table and four matching chairs. We are writing to inform you of a slight delay.</p>
<p>Due to unexpectedly high demand, the dining table is temporarily out of stock. We expect to restock within ten business days. The chairs, however, are ready and can be shipped immediately.</p>
<p>You have two options:</p>
<div class="bullet"><b>Option A:</b> We ship the chairs now and the table separately once restocked, at no extra shipping cost.</div>
<div class="bullet"><b>Option B:</b> We wait and ship everything together once the table is available.</div>
<p>Please reply by April 10 to let us know your preference. If we do not hear from you, we will proceed with Option B by default.</p>
<p>We apologize for the inconvenience and appreciate your understanding.</p>
<p>Sincerely,<br>Pinewood Customer Support</p>`
  }],
  wordCount:160,
  translation:`チョ様

オークリッジのダイニングテーブルと、それに合う椅子4脚をご注文いただきありがとうございます。わずかな遅延についてお知らせいたします。

予想以上の需要により、ダイニングテーブルが一時的に在庫切れとなっております。10営業日以内に再入荷の見込みです。ただし椅子は準備ができており、すぐに発送可能です。

2つの選択肢がございます：
・オプションA：椅子を今すぐ発送し、テーブルは再入荷次第別送（追加送料なし）
・オプションB：テーブルが入手可能になるまで待ち、すべて同梱で発送

4月10日までにご希望をご返信ください。ご連絡がない場合は、初期設定としてオプションBで進めます。

ご不便をおかけして申し訳ございません。ご理解に感謝いたします。

パインウッド・カスタマーサポート`,
  questions:[
    {q:"What is the problem described in the email?",options:["The wrong item was shipped","An item is temporarily out of stock","The payment failed","The order was canceled"],answer:1,explanation:"テーブルが一時的に在庫切れ（temporarily out of stock）であることが問題です。"},
    {q:"What will happen if Mr. Cho does not reply?",options:["The order will be canceled","Option A will be chosen","Option B will be chosen","A refund will be issued"],answer:2,explanation:"「If we do not hear from you, we will proceed with Option B by default」とあります。"},
    {q:"What is true about the chairs?",options:["They are out of stock","They are ready to ship immediately","They were discontinued","They require assembly"],answer:1,explanation:"椅子は準備済みですぐ発送可能（ready and can be shipped immediately）です。"}
  ]
},
{
  type:"single", genre:"notice", genreLabel:"お知らせ",
  passages:[{
    title:"Employee Parking Policy Update",
    meta:"Memo — Human Resources",
    body:`<div class="email-header"><div><b>To:</b> All Staff</div><div><b>From:</b> Facilities Management</div><div><b>Re:</b> New Parking Arrangements</div></div>
<p>Starting <b>June 1</b>, the company will implement a new parking system to address ongoing congestion in the main lot.</p>
<p>Each employee will be assigned a numbered parking space based on department. Your assigned number will be emailed to you by May 25. Please park only in your designated space.</p>
<p>Visitors and clients should use the spaces marked in blue near the main entrance. These spaces are reserved and should not be used by staff at any time.</p>
<p>Employees who carpool with two or more colleagues may apply for premium spaces closer to the building entrance. To apply, submit the carpool form available on the company intranet by May 20.</p>
<p>Bicycle racks have also been added near the east entrance to encourage eco-friendly commuting. We appreciate your cooperation in making our parking facilities more organized.</p>`
  }],
  wordCount:160,
  translation:`全スタッフへ
施設管理部より
件名：新しい駐車場の取り決め

6月1日より、メイン駐車場の慢性的な混雑に対応するため、新しい駐車システムを導入します。

各従業員には部署ごとに番号付きの駐車スペースが割り当てられます。割り当て番号は5月25日までにメールで送られます。指定されたスペースにのみ駐車してください。

来客およびクライアントは、正面玄関近くの青色で示されたスペースをご利用ください。これらは予約席であり、スタッフはいかなる時も使用できません。

2人以上の同僚と相乗りする従業員は、建物入口により近いプレミアムスペースに応募できます。応募するには、5月20日までに社内イントラネットにある相乗りフォームを提出してください。

エコ通勤を促進するため、東口付近に駐輪場も追加しました。駐車設備をより整理されたものにするためのご協力に感謝します。`,
  questions:[
    {q:"What is the purpose of the memo?",options:["To announce a new parking system","To increase parking fees","To close the parking lot","To hire parking attendants"],answer:0,explanation:"混雑解消のための新しい駐車システム導入を知らせています。"},
    {q:"Who can apply for premium parking spaces?",options:["New employees","Employees who carpool","Department managers only","Visitors"],answer:1,explanation:"2人以上で相乗りする従業員がプレミアムスペースに応募できます。"},
    {q:"What was added near the east entrance?",options:["A new building","Bicycle racks","Visitor spaces","A security gate"],answer:1,explanation:"「Bicycle racks have also been added near the east entrance」とあります。"}
  ]
},
{
  type:"single", genre:"article", genreLabel:"記事",
  passages:[{
    title:"City Launches Bike-Sharing Program",
    meta:"Metro Daily News",
    body:`<p>The city of Lakeside has launched a new bike-sharing program aimed at reducing traffic and promoting healthier lifestyles. The program, called CityCycle, began operating Monday with 200 bicycles available at 25 stations across the downtown area.</p>
<p>Users can unlock a bike using a smartphone app and return it to any station. The first 30 minutes of each ride are free, after which a small fee applies. Monthly and annual passes are also available at discounted rates.</p>
<p>"We want to make cycling an easy and affordable option for everyone," said city transportation director Helen Cho. "Early feedback has been overwhelmingly positive."</p>
<p>During the first three days, more than 1,500 rides were recorded. City officials say they plan to expand the program to residential neighborhoods by the end of the year if demand continues. Critics, however, have raised concerns about bicycle safety and the need for more dedicated bike lanes.</p>`
  }],
  wordCount:160,
  translation:`レイクサイド市は、交通渋滞を減らし、より健康的なライフスタイルを促進することを目的とした新しい自転車シェアリングプログラムを開始した。「シティサイクル」と呼ばれるこのプログラムは月曜に運用を開始し、ダウンタウン全域の25か所のステーションで200台の自転車が利用可能となった。

利用者はスマートフォンアプリで自転車を解錠し、任意のステーションに返却できる。各乗車の最初の30分は無料で、その後は少額の料金がかかる。月間および年間パスも割引価格で利用できる。

「サイクリングを誰にとっても簡単で手頃な選択肢にしたいのです」と市交通局長のヘレン・チョは語った。「初期の反応は圧倒的に好意的です」

最初の3日間で1,500回以上の乗車が記録された。市当局は、需要が続けば年末までに住宅地へプログラムを拡大する予定だと述べている。一方で批評家は、自転車の安全性と専用レーンの必要性について懸念を示している。`,
  questions:[
    {q:"What is the main goal of the CityCycle program?",options:["To increase city revenue","To reduce traffic and promote health","To replace public buses","To attract tourists"],answer:1,explanation:"「reducing traffic and promoting healthier lifestyles」が目的です。"},
    {q:"How long is each ride free?",options:["The first 15 minutes","The first 30 minutes","The first hour","Rides are never free"],answer:1,explanation:"「The first 30 minutes of each ride are free」とあります。"},
    {q:"What concern did critics raise?",options:["The high cost","Bicycle safety and bike lanes","The number of stations","The app design"],answer:1,explanation:"批評家は自転車の安全性と専用レーンの必要性を懸念しています。"}
  ]
},
{
  type:"single", genre:"email", genreLabel:"Eメール",
  passages:[{
    title:"Conference Registration Confirmation",
    meta:"From: Global Marketing Summit",
    body:`<div class="email-header"><div><b>From:</b> register@gmsummit.org</div><div><b>To:</b> Patricia Nguyen</div><div><b>Subject:</b> Registration Confirmed — GMS 2026</div></div>
<p>Dear Ms. Nguyen,</p>
<p>Your registration for the Global Marketing Summit 2026 is confirmed. The event will take place from <b>September 14 to 16</b> at the Crestview Convention Center.</p>
<p>Your registration includes access to all keynote sessions, workshops, and the networking dinner on the evening of September 15. A printed badge will be available for pickup at the registration desk starting at 8 AM on the first day.</p>
<p>Please note that the optional pre-conference workshop on September 13 requires separate registration and an additional fee of $75. Spaces are limited, so we recommend signing up soon if you are interested.</p>
<p>A detailed schedule and venue map are attached. We also encourage you to download our event app, which allows you to build a personalized agenda and message other attendees.</p>
<p>We look forward to welcoming you in September.</p>`
  }],
  wordCount:165,
  translation:`グエン様

グローバル・マーケティング・サミット2026へのご登録が確定しました。イベントは9月14日から16日まで、クレストビュー・コンベンションセンターで開催されます。

ご登録には、すべての基調講演、ワークショップ、そして9月15日夜のネットワーキングディナーへのアクセスが含まれます。印刷されたバッジは初日の午前8時から登録デスクでお受け取りいただけます。

なお、9月13日の任意の事前カンファレンス・ワークショップは別途登録と75ドルの追加料金が必要です。席に限りがありますので、ご興味があればお早めの申し込みをおすすめします。

詳細なスケジュールと会場マップを添付します。また、イベントアプリのダウンロードもおすすめします。個別の予定表を作成したり、他の参加者にメッセージを送ったりできます。

9月にお会いできるのを楽しみにしております。`,
  questions:[
    {q:"What does the standard registration include?",options:["The pre-conference workshop","The networking dinner","Airport transportation","Hotel accommodation"],answer:1,explanation:"標準登録にはネットワーキングディナーが含まれます。事前ワークショップは別料金です。"},
    {q:"What is required for the September 13 workshop?",options:["A separate registration and fee","A formal invitation","Manager approval","Nothing extra"],answer:0,explanation:"「requires separate registration and an additional fee of $75」とあります。"},
    {q:"What can attendees do with the event app?",options:["Pay for parking","Build a personalized agenda","Order meals","Book hotels"],answer:1,explanation:"アプリで個別予定表の作成や参加者へのメッセージ送信ができます。"}
  ]
},
{
  type:"single", genre:"ad", genreLabel:"広告",
  passages:[{
    title:"Grand Reopening Sale",
    meta:"Brightway Electronics",
    body:`<div class="flyer-center"><div class="flyer-big">GRAND REOPENING SALE!</div><div class="flyer-price">Up to 40% OFF</div></div>
<p>After two months of renovations, <b>Brightway Electronics</b> is thrilled to welcome you back to our newly redesigned store on Harbor Road.</p>
<p>Celebrate with us from <b>May 10 to May 17</b> and enjoy massive savings storewide:</p>
<div class="bullet">Laptops and tablets — up to 30% off</div>
<div class="bullet">Home appliances — up to 40% off</div>
<div class="bullet">Accessories — buy two, get one free</div>
<p>The first 50 customers each day will receive a free gift. Members of our loyalty program get an extra 5% discount and early access on May 9.</p>
<p>Our new store features a dedicated repair center and interactive product displays. Knowledgeable staff are on hand to help you find exactly what you need.</p>
<p>Visit us at 88 Harbor Road, open daily 9 AM to 9 PM during the sale.</p>`
  }],
  wordCount:160,
  translation:`グランド・リオープンセール！
最大40％オフ

2か月の改装を経て、ブライトウェイ・エレクトロニクスは、ハーバーロードに新しく生まれ変わった店舗でお客様をお迎えできることを大変嬉しく思います。

5月10日から5月17日まで一緒にお祝いし、店内全品で大幅な割引をお楽しみください：
・ノートパソコンとタブレット — 最大30％オフ
・家電 — 最大40％オフ
・アクセサリー — 2つ買うと1つ無料

毎日先着50名様に無料ギフトをプレゼント。ロイヤルティプログラム会員は追加5％割引と5月9日の先行入場が可能です。

新店舗には専用の修理センターとインタラクティブな製品展示があります。知識豊富なスタッフが、お探しのものをぴったり見つけるお手伝いをします。

セール期間中、ハーバーロード88番地にて毎日午前9時〜午後9時営業。`,
  questions:[
    {q:"Why is the store having a sale?",options:["It is going out of business","It is celebrating a grand reopening","It is changing owners","It is moving locations"],answer:1,explanation:"改装後のグランド・リオープンを祝うセールです。"},
    {q:"What discount applies to home appliances?",options:["Up to 30% off","Up to 40% off","Buy two, get one free","An extra 5% off"],answer:1,explanation:"家電は最大40％オフです。"},
    {q:"What benefit do loyalty program members receive?",options:["Free shipping","An extra 5% discount and early access","A free laptop","A repair voucher"],answer:1,explanation:"会員は追加5％割引と5月9日の先行入場ができます。"}
  ]
},
{
  type:"single", genre:"notice", genreLabel:"お知らせ",
  passages:[{
    title:"Software Update Schedule",
    meta:"IT Department Announcement",
    body:`<div class="email-header"><div><b>To:</b> All Employees</div><div><b>From:</b> IT Support Team</div><div><b>Subject:</b> Scheduled System Maintenance</div></div>
<p>The IT Department will perform a major software update to our internal systems this weekend. During the update, several services will be temporarily unavailable.</p>
<p><b>Maintenance window:</b> Saturday 8 PM to Sunday 6 AM</p>
<p>The following systems will be affected:</p>
<div class="bullet">Email and calendar services</div>
<div class="bullet">The shared file server</div>
<div class="bullet">The employee timesheet portal</div>
<p>Please save and back up any important files before Saturday evening. Any unsaved work on the shared server may be lost during the update.</p>
<p>After the update, you will be required to reset your password the next time you log in. Instructions will be sent to your personal email address. If you experience any issues on Monday morning, please contact the help desk at extension 4500.</p>
<p>Thank you for your cooperation.</p>`
  }],
  wordCount:155,
  translation:`全従業員へ
ITサポートチームより
件名：システムメンテナンスの予定

IT部門は今週末、社内システムの大規模なソフトウェア更新を行います。更新中、いくつかのサービスが一時的に利用できなくなります。

メンテナンス時間帯：土曜午後8時〜日曜午前6時

影響を受けるシステム：
・メールおよびカレンダーサービス
・共有ファイルサーバー
・従業員タイムシートポータル

土曜の夕方までに重要なファイルを保存・バックアップしてください。共有サーバー上の未保存の作業は更新中に失われる可能性があります。

更新後、次回ログイン時にパスワードのリセットが必要になります。手順は個人のメールアドレスに送られます。月曜の朝に問題が発生した場合は、内線4500のヘルプデスクまでご連絡ください。`,
  questions:[
    {q:"When will the maintenance take place?",options:["Friday night","Saturday 8 PM to Sunday 6 AM","Sunday all day","Monday morning"],answer:1,explanation:"「Saturday 8 PM to Sunday 6 AM」がメンテナンス時間です。"},
    {q:"What should employees do before Saturday evening?",options:["Reset their passwords","Back up important files","Contact the help desk","Submit timesheets"],answer:1,explanation:"重要ファイルの保存・バックアップが必要です。"},
    {q:"What will employees have to do after the update?",options:["Reinstall software","Reset their password","Buy new computers","Attend a training session"],answer:1,explanation:"更新後、次回ログイン時にパスワードのリセットが必要です。"}
  ]
},
{
  type:"single", genre:"email", genreLabel:"Eメール",
  passages:[{
    title:"Thank You and Feedback Request",
    meta:"From: Maplewood Catering",
    body:`<div class="email-header"><div><b>From:</b> events@maplewoodcatering.com</div><div><b>To:</b> Robert Sanders</div><div><b>Subject:</b> Thank You for Choosing Maplewood</div></div>
<p>Dear Mr. Sanders,</p>
<p>Thank you for choosing Maplewood Catering for your company's anniversary celebration last Friday. We hope you and your guests enjoyed the meal and service.</p>
<p>It was our pleasure to prepare the three-course dinner for your 120 guests. We were especially glad to accommodate the various dietary requirements you mentioned, including the vegetarian and gluten-free options.</p>
<p>We would greatly value your feedback. Could you spare a few minutes to complete a short online survey? Your responses will help us continue improving our service. The survey link is below and will remain active for two weeks.</p>
<p>As a token of our appreciation, anyone who completes the survey will receive a <b>10% discount</b> on their next booking with us.</p>
<p>We hope to have the opportunity to serve you again in the future.</p>
<p>Warm regards,<br>The Maplewood Catering Team</p>`
  }],
  wordCount:165,
  translation:`サンダース様

先週金曜日の御社の記念式典にメープルウッド・ケータリングをお選びいただき、ありがとうございました。お客様とゲストの皆様にお食事とサービスをお楽しみいただけたことを願っております。

120名のゲストのために3コースのディナーを準備させていただけたことを光栄に思います。ベジタリアンやグルテンフリーのオプションを含む、お伝えいただいたさまざまな食事制限に対応できたことを特に嬉しく思います。

ぜひお客様のご意見をお聞かせください。短いオンラインアンケートにお答えいただくお時間を数分いただけますでしょうか。ご回答はサービス改善に役立てさせていただきます。アンケートのリンクは下記にあり、2週間有効です。

感謝のしるしとして、アンケートにお答えいただいた方には次回ご予約時に10％割引をご提供します。

またお客様にサービスを提供できる機会を願っております。

メープルウッド・ケータリングチーム`,
  questions:[
    {q:"What event did Maplewood Catering provide service for?",options:["A wedding","A company anniversary celebration","A graduation party","A charity gala"],answer:1,explanation:"「your company's anniversary celebration」のために提供しました。"},
    {q:"What is Mr. Sanders asked to do?",options:["Pay the remaining balance","Complete an online survey","Book another event","Recommend the company"],answer:1,explanation:"短いオンラインアンケートへの回答を依頼されています。"},
    {q:"What will survey participants receive?",options:["A free meal","A 10% discount on the next booking","A gift card","A refund"],answer:1,explanation:"アンケート回答者は次回予約で10％割引を受けられます。"}
  ]
}
];
