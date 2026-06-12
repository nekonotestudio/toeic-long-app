// passages2.js — TOEIC Part 7 ダブル/トリプルパッセージ集

const PASSAGES2 = [
{
  type:"double", genre:"email", genreLabel:"ダブル（広告＋メール）",
  passages:[
    {
      title:"Summer Language Courses",
      meta:"Riverside Language Institute",
      body:`<div class="flyer-center"><div class="flyer-big">SUMMER LANGUAGE COURSES</div></div>
<p>Improve your skills this summer at Riverside Language Institute! We offer small-group classes taught by certified instructors.</p>
<table class="job-table">
<tr><td>Course</td><td>Schedule</td><td>Price</td></tr>
<tr><td>Beginner Spanish</td><td>Mon/Wed evenings</td><td>$240</td></tr>
<tr><td>Business English</td><td>Tue/Thu mornings</td><td>$320</td></tr>
<tr><td>Conversational French</td><td>Saturday afternoons</td><td>$200</td></tr>
<tr><td>Intensive Japanese</td><td>Daily, 2 weeks</td><td>$480</td></tr>
</table>
<p>All courses run from July 1 to August 15. Register before June 15 for a 10% early-bird discount. Materials are included in the price.</p>`
    },
    {
      title:"Re: Course Inquiry",
      meta:"From: Riverside Language Institute",
      body:`<div class="email-header"><div><b>From:</b> info@riversidelang.edu</div><div><b>To:</b> Emma Larsson</div><div><b>Subject:</b> Re: Course Inquiry</div></div>
<p>Dear Ms. Larsson,</p>
<p>Thank you for your interest in our summer programs. In response to your question, the Business English course is indeed suitable for intermediate learners like yourself.</p>
<p>Since you mentioned that mornings work best for your schedule, this course would be an excellent fit. I'm also pleased to confirm that if you register before June 15, you will qualify for the early-bird discount.</p>
<p>One note: this particular course has only three seats remaining, so I'd recommend registering soon. You can sign up through our website or by replying to this email.</p>
<p>Best regards,<br>David Kim, Course Coordinator</p>`
    }
  ],
  wordCount:230,
  translation:`【広告】サマー言語コース
この夏、リバーサイド言語学院でスキルを磨きましょう！認定講師による少人数制クラスを提供しています。
コース／スケジュール／料金
初級スペイン語／月・水の夜／240ドル
ビジネス英語／火・木の午前/320ドル
会話フランス語／土曜午後／200ドル
集中日本語／毎日・2週間／480ドル
全コース7月1日〜8月15日。6月15日までの登録で10％の早期割引。教材は料金に含まれます。

【メール】コースのお問い合わせへの返信
ラーソン様
夏のプログラムにご関心をお寄せいただきありがとうございます。ご質問へのお答えですが、ビジネス英語コースはあなたのような中級学習者に確かに適しています。
午前中がご都合に最も良いとのことでしたので、このコースは最適です。また、6月15日までにご登録いただければ早期割引の対象となることを確認いたしました。
一点、このコースは残り3席のみですので、お早めの登録をおすすめします。ウェブサイトまたはこのメールへの返信でお申し込みいただけます。
デビッド・キム、コースコーディネーター`,
  questions:[
    {q:"Which course is David Kim recommending to Ms. Larsson?",options:["Beginner Spanish","Business English","Conversational French","Intensive Japanese"],answer:1,explanation:"メールでビジネス英語コースを勧めています。"},
    {q:"How much would Ms. Larsson likely pay before the discount?",options:["$200","$240","$320","$480"],answer:2,explanation:"ビジネス英語コースは表より$320です。"},
    {q:"What is implied about the Business English course?",options:["It is fully booked","It has only a few seats left","It is for beginners only","It runs in the evening"],answer:1,explanation:"「only three seats remaining」と残り少ないことが示されています。"},
    {q:"To get the early-bird discount, when must Ms. Larsson register?",options:["Before June 15","Before July 1","Before August 15","Anytime in summer"],answer:0,explanation:"両文書とも6月15日までの登録で早期割引と述べています。"}
  ]
},
{
  type:"double", genre:"email", genreLabel:"ダブル（メール＋返信）",
  passages:[
    {
      title:"Venue Booking Request",
      meta:"From: Tech Innovators Group",
      body:`<div class="email-header"><div><b>From:</b> events@techinnovators.org</div><div><b>To:</b> bookings@grandhall.com</div><div><b>Subject:</b> Booking Inquiry for October Event</div></div>
<p>Hello,</p>
<p>We are planning our annual technology conference and are interested in renting your venue. We expect approximately 250 attendees and would need the space for a full day on <b>October 18</b>.</p>
<p>Our requirements include:</p>
<div class="bullet">A main hall with stage and projector</div>
<div class="bullet">Two smaller rooms for breakout sessions</div>
<div class="bullet">Catering for lunch and coffee breaks</div>
<p>Could you please send us availability and pricing information? We would also like to know if parking is available for our guests.</p>
<p>Thank you,<br>Sandra Mills, Event Manager</p>`
    },
    {
      title:"Re: Booking Inquiry",
      meta:"From: Grand Hall Events",
      body:`<div class="email-header"><div><b>From:</b> bookings@grandhall.com</div><div><b>To:</b> Sandra Mills</div><div><b>Subject:</b> Re: Booking Inquiry for October Event</div></div>
<p>Dear Ms. Mills,</p>
<p>Thank you for considering Grand Hall. I'm happy to confirm that October 18 is available.</p>
<p>Our main hall comfortably seats 300 and includes a stage and projector. We have three breakout rooms, so your requirement of two will be easily met. Our in-house catering team can provide both lunch and coffee service.</p>
<p>The full-day rental, including catering for 250 guests, would be <b>$4,800</b>. Regarding your question, we offer free parking for up to 100 vehicles, with additional street parking nearby.</p>
<p>To secure the date, we require a 25% deposit. Please let me know if you'd like to proceed.</p>
<p>Best regards,<br>Anthony Russo, Venue Coordinator</p>`
    }
  ],
  wordCount:240,
  translation:`【メール】会場予約のお問い合わせ
こんにちは。
私たちは年次技術カンファレンスを計画しており、貴施設のレンタルに興味があります。約250名の参加者を見込んでおり、10月18日の終日、スペースが必要です。
必要な設備：
・ステージとプロジェクター付きのメインホール
・分科会用の小部屋2つ
・昼食とコーヒーブレイクのケータリング
空き状況と料金情報をお送りいただけますか？ゲスト用の駐車場があるかも知りたいです。
サンドラ・ミルズ、イベントマネージャー

【返信】お問い合わせへの返信
ミルズ様
グランドホールをご検討いただきありがとうございます。10月18日は空いていることを確認できて嬉しく思います。
メインホールは余裕で300名収容でき、ステージとプロジェクターを備えています。分科会室は3つありますので、2つというご要望は容易に満たせます。館内のケータリングチームが昼食とコーヒーサービスの両方を提供できます。
250名分のケータリングを含む終日レンタルは4,800ドルです。ご質問の件ですが、100台まで無料駐車場を提供しており、近隣に追加の路上駐車もあります。
日程を確保するには25％の手付金が必要です。お進めになりたい場合はお知らせください。
アンソニー・ルッソ、会場コーディネーター`,
  questions:[
    {q:"What is the purpose of the first email?",options:["To cancel a booking","To inquire about renting a venue","To complain about a service","To confirm a payment"],answer:1,explanation:"会場レンタルの問い合わせが目的です。"},
    {q:"How many breakout rooms does Grand Hall have?",options:["One","Two","Three","Four"],answer:2,explanation:"返信で「three breakout rooms」とあります。"},
    {q:"What did Ms. Mills specifically ask about besides the space?",options:["Hotel rooms","Parking availability","Internet speed","Security staff"],answer:1,explanation:"駐車場の有無を尋ねていました。"},
    {q:"What is required to secure the booking?",options:["Full payment upfront","A 25% deposit","A signed contract only","A reference letter"],answer:1,explanation:"日程確保には25％の手付金が必要です。"}
  ]
},
{
  type:"double", genre:"notice", genreLabel:"ダブル（お知らせ＋メール）",
  passages:[
    {
      title:"Office Relocation Announcement",
      meta:"Crestline Consulting",
      body:`<div class="notice-box"><div class="notice-title">WE ARE MOVING!</div>
<p>Crestline Consulting will relocate to a larger office to accommodate our growing team.</p></div>
<p><b>New address:</b> 450 Summit Boulevard, 12th Floor</p>
<p><b>Moving date:</b> The office will close at noon on Friday, August 22, and reopen at the new location on Monday, August 25.</p>
<p>During the move, phone and email services will remain active. However, in-person meetings should be scheduled for August 25 or later. Our phone numbers and email addresses will not change.</p>
<p>The new office offers easier access to public transportation and is just a five-minute walk from Summit Station. Free visitor parking is also available in the building's underground garage.</p>`
    },
    {
      title:"Question about the move",
      meta:"From: a client",
      body:`<div class="email-header"><div><b>From:</b> j.foster@brightmail.com</div><div><b>To:</b> contact@crestlineconsulting.com</div><div><b>Subject:</b> Meeting on August 25</div></div>
<p>Hi,</p>
<p>I saw your relocation announcement. I currently have a meeting scheduled with your team for the morning of August 25 — your first day at the new office. I just want to make sure that's still going ahead, or whether I should expect a delay due to the move.</p>
<p>Also, could you confirm the best way to reach the new office by train? I usually come by public transit.</p>
<p>Thanks,<br>Jordan Foster</p>`
    }
  ],
  wordCount:220,
  translation:`【お知らせ】オフィス移転のお知らせ
私たちは引っ越します！
クレストライン・コンサルティングは、成長するチームに対応するため、より広いオフィスに移転します。
新住所：サミット大通り450番地、12階
移転日：オフィスは8月22日（金）正午に閉まり、8月25日（月）に新しい場所で再開します。
移転中も電話とメールのサービスは継続します。ただし、対面の打ち合わせは8月25日以降にご予約ください。電話番号とメールアドレスは変わりません。
新オフィスは公共交通機関へのアクセスが良く、サミット駅から徒歩わずか5分です。建物の地下駐車場には無料の来客用駐車場もあります。

【メール】移転についての質問
こんにちは。
移転のお知らせを拝見しました。現在、御社チームと8月25日の午前中に打ち合わせの予定があります — 新オフィスでの初日です。それが予定通り行われるのか、それとも移転による遅れを見込むべきか確認したいです。
また、新オフィスへ電車で行く最善の方法を教えていただけますか？普段は公共交通機関で伺います。
ジョーダン・フォスター`,
  questions:[
    {q:"Why is Crestline Consulting moving?",options:["To reduce costs","To accommodate a growing team","To be closer to a client","Because of a lease expiration"],answer:1,explanation:"「accommodate our growing team」が理由です。"},
    {q:"When will the new office open?",options:["August 22","August 23","August 25","September 1"],answer:2,explanation:"新オフィスは8月25日（月）に再開します。"},
    {q:"Based on the announcement, is Mr. Foster's meeting likely to proceed?",options:["No, the office is closed that day","Yes, that is the first day at the new office","Only if rescheduled","Only in the afternoon"],answer:1,explanation:"8月25日は新オフィスの初日で、対面会議が可能な日です。"},
    {q:"What transportation detail would answer Mr. Foster's question?",options:["Free underground parking","A five-minute walk from Summit Station","A shuttle bus service","A taxi stand nearby"],answer:1,explanation:"電車での行き方を尋ねており、サミット駅から徒歩5分という情報が該当します。"}
  ]
},
{
  type:"triple", genre:"email", genreLabel:"トリプル（日程＋メール＋メール）",
  passages:[
    {
      title:"Business Trip Itinerary",
      meta:"For: Rachel Kim — Tokyo Trip",
      body:`<table class="job-table">
<tr><td>Date</td><td>Activity</td></tr>
<tr><td>May 6</td><td>Flight to Tokyo (depart 9:00 AM)</td></tr>
<tr><td>May 7</td><td>Factory tour, Yokohama plant</td></tr>
<tr><td>May 8</td><td>Client meeting, Tokyo HQ (2 PM)</td></tr>
<tr><td>May 9</td><td>Return flight (depart 6:00 PM)</td></tr>
</table>
<p>Hotel: Sakura Business Hotel, near Tokyo Station. All ground transportation arranged by our Tokyo office.</p>`
    },
    {
      title:"Schedule Change",
      meta:"From: Tokyo Office",
      body:`<div class="email-header"><div><b>From:</b> tokyo.office@global-mfg.com</div><div><b>To:</b> Rachel Kim</div><div><b>Subject:</b> Important: Meeting Time Change</div></div>
<p>Dear Ms. Kim,</p>
<p>We need to inform you of a change to your itinerary. The client has requested to move the May 8 meeting from 2 PM to <b>10 AM</b> due to a scheduling conflict on their end.</p>
<p>This should not affect your other plans, but please confirm that the earlier time works for you. A car will pick you up from the hotel at 9:15 AM that day.</p>
<p>Best,<br>Tokyo Office Team</p>`
    },
    {
      title:"Re: Meeting Time Change",
      meta:"From: Rachel Kim",
      body:`<div class="email-header"><div><b>From:</b> r.kim@global-mfg.com</div><div><b>To:</b> Tokyo Office</div><div><b>Subject:</b> Re: Important: Meeting Time Change</div></div>
<p>Hello,</p>
<p>Thank you for the update. The earlier meeting time works fine for me. However, this now overlaps slightly with my planned visit to the Yokohama plant — wait, no, that's the day before, so there's no conflict.</p>
<p>One request: since the meeting now ends earlier, I'd like to use the free afternoon to visit a few local suppliers if possible. Could someone from your office help arrange that?</p>
<p>Thanks,<br>Rachel</p>`
    }
  ],
  wordCount:260,
  translation:`【日程表】出張日程 — レイチェル・キム 東京出張
日付／活動
5月6日／東京へのフライト（午前9:00出発）
5月7日／工場見学、横浜工場
5月8日／クライアント会議、東京本社（午後2時）
5月9日／帰りのフライト（午後6:00出発）
ホテル：さくらビジネスホテル（東京駅近く）。すべての陸上移動は東京オフィスが手配。

【メール】日程変更
キム様
日程に変更があることをお知らせします。クライアント側の都合により、5月8日の会議を午後2時から午前10時に移したいとの要望がありました。
他のご予定には影響しないはずですが、早まった時間で問題ないかご確認ください。当日は午前9時15分に車がホテルへお迎えに上がります。
東京オフィスチーム

【返信】会議時間変更への返信
こんにちは。
更新ありがとうございます。早まった会議時間で問題ありません。ただ、これだと横浜工場訪問の予定と少し重なる — いえ、あれは前日なので問題ありませんね。
一つお願いです。会議が早く終わるので、空いた午後を使って可能なら地元のサプライヤーを数社訪問したいです。オフィスの方に手配を手伝っていただけますか？
レイチェル`,
  questions:[
    {q:"What is the original time of the May 8 client meeting?",options:["9:15 AM","10 AM","2 PM","6 PM"],answer:2,explanation:"日程表では5月8日の会議は午後2時です。"},
    {q:"Why was the meeting time changed?",options:["Ms. Kim requested it","Due to the client's scheduling conflict","Because of a flight delay","Due to weather"],answer:1,explanation:"クライアント側の都合（scheduling conflict）による変更です。"},
    {q:"What time will the car pick up Ms. Kim on May 8?",options:["9:00 AM","9:15 AM","10 AM","2 PM"],answer:1,explanation:"メールで当日午前9時15分に車が迎えに来ると述べています。"},
    {q:"What does Ms. Kim ask the Tokyo office to help with?",options:["Rebooking her flight","Arranging visits to local suppliers","Changing her hotel","Canceling the factory tour"],answer:1,explanation:"空いた午後に地元サプライヤー訪問の手配を依頼しています。"},
    {q:"Why is there NO conflict with the Yokohama plant visit?",options:["It was canceled","It is scheduled for the day before","It is in the evening","It was moved to May 9"],answer:1,explanation:"横浜工場見学は前日（5月7日）なので会議と重なりません。"}
  ]
},
{
  type:"double", genre:"article", genreLabel:"ダブル（記事＋メール）",
  passages:[
    {
      title:"Startup Wins Innovation Award",
      meta:"Tech Weekly",
      body:`<p>Local startup GreenSprout has won this year's Regional Innovation Award for its biodegradable food packaging. The company, founded just three years ago by former engineering students, beat out more than 40 competitors.</p>
<p>GreenSprout's packaging breaks down completely within 90 days, compared to hundreds of years for conventional plastics. Several local restaurants have already adopted the product.</p>
<p>"This award validates everything we've worked for," said co-founder Alex Tran. The company plans to use the $50,000 prize to expand production and hire additional staff. They are also seeking partnerships with larger retail chains.</p>`
    },
    {
      title:"Partnership Proposal",
      meta:"From: FreshMart Grocery",
      body:`<div class="email-header"><div><b>From:</b> partnerships@freshmart.com</div><div><b>To:</b> Alex Tran</div><div><b>Subject:</b> Partnership Opportunity</div></div>
<p>Dear Mr. Tran,</p>
<p>Congratulations on winning the Regional Innovation Award! I read about GreenSprout in Tech Weekly and was very impressed by your biodegradable packaging.</p>
<p>FreshMart operates 30 grocery stores in the region, and we are actively looking to reduce our environmental footprint. We believe your product could be a great fit for our fresh produce section.</p>
<p>Would you be available for a meeting next week to discuss a possible partnership? We are particularly interested in whether you can scale production to meet the demand of all 30 stores.</p>
<p>Looking forward to hearing from you.</p>
<p>Best,<br>Monica Reed, Sustainability Director</p>`
    }
  ],
  wordCount:235,
  translation:`【記事】スタートアップがイノベーション賞を受賞
地元スタートアップのグリーンスプラウトが、生分解性食品包装で今年の地域イノベーション賞を受賞した。わずか3年前に元工学部の学生たちによって設立されたこの会社は、40社以上の競合を打ち負かした。
グリーンスプラウトの包装は90日以内に完全に分解する。従来のプラスチックが数百年かかるのと対照的だ。すでにいくつかの地元レストランがこの製品を採用している。
「この賞は私たちが努力してきたすべてを認めてくれるものです」と共同創業者のアレックス・トランは語った。同社は5万ドルの賞金を生産拡大と追加スタッフの雇用に使う予定だ。また、より大きな小売チェーンとの提携も模索している。

【メール】提携の提案
トラン様
地域イノベーション賞の受賞おめでとうございます！Tech Weeklyでグリーンスプラウトについて読み、生分解性包装に大変感銘を受けました。
フレッシュマートは地域で30店舗の食料品店を運営しており、環境負荷の削減に積極的に取り組んでいます。御社の製品は当社の生鮮食品売り場にぴったりだと考えています。
来週、提携の可能性について話し合う打ち合わせのお時間はありますか？特に、30店舗すべての需要に応えられるよう生産を拡大できるかに関心があります。
ご連絡をお待ちしております。
モニカ・リード、サステナビリティ部長`,
  questions:[
    {q:"What did GreenSprout win an award for?",options:["A new mobile app","Biodegradable food packaging","A recycling service","An electric vehicle"],answer:1,explanation:"生分解性食品包装で受賞しました。"},
    {q:"How does GreenSprout plan to use the prize money?",options:["To pay off debts","To expand production and hire staff","To buy a new office","To advertise on TV"],answer:1,explanation:"賞金を生産拡大とスタッフ雇用に使う予定です。"},
    {q:"Why is FreshMart interested in GreenSprout?",options:["To reduce its environmental footprint","To lower its prices","To open new stores","To win an award"],answer:0,explanation:"環境負荷を減らすため、グリーンスプラウトの製品に関心があります。"},
    {q:"What is FreshMart's main concern about the partnership?",options:["The product's color","Whether production can scale to 30 stores","The delivery schedule","The packaging size"],answer:1,explanation:"30店舗の需要に応えられる生産拡大が可能かを特に気にしています。"}
  ]
}
];
