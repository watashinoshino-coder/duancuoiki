import { GrammarFlashcard, GrammarTopic } from '../types/study';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  // ==================== UNIT 1 ====================
  {
    id: 'g-u1-tenses',
    unit: 1,
    title: 'Present Perfect vs. Past Simple (Thì Hiện tại hoàn thành & Quá khứ đơn)',
    definition:
      'Present Perfect diễn tả hành động xảy ra trong quá khứ nhưng còn liên quan/kéo dài đến hiện tại hoặc không rõ thời điểm. Past Simple diễn tả hành động đã xảy ra và chấm dứt hoàn toàn tại một thời điểm xác định trong quá khứ.',
    formulas: [
      'Present Perfect: (+) S + have/has + V3/ed | (-) S + have/has + not + V3/ed | (?) Have/Has + S + V3/ed?',
      'Past Simple (Động từ thường): (+) S + V2/ed | (-) S + did not + V0 | (?) Did + S + V0?',
      'Past Simple (To be): (+) S + was/were | (-) S + wasn’t/weren’t | (?) Was/Were + S?',
    ],
    usages: [
      'Present Perfect — Hành động bắt đầu trong quá khứ và vẫn tiếp tục ở hiện tại (dùng với since / for).',
      'Present Perfect — Kinh nghiệm, trải nghiệm cho tới hiện tại (ever / never) hoặc vừa mới xảy ra (just / recently).',
      'Present Perfect — Hành động đã xảy ra trong quá khứ nhưng kết quả vẫn còn ảnh hưởng đến hiện tại.',
      'Past Simple — Hành động đã xảy ra và kết thúc hoàn toàn trong quá khứ với mốc thời gian xác định.',
      'Past Simple — Chuỗi hành động nối tiếp nhau trong quá khứ hoặc thói quen cũ không còn ở hiện tại.',
    ],
    signals: [
      'Present Perfect: since + mốc thời gian, for + khoảng thời gian, already, yet, just, ever, never, recently, lately, so far, up to now, since then.',
      'Past Simple: yesterday, ago, last (week/month/year), in + năm quá khứ (in 2020), when + mệnh đề quá khứ.',
    ],
    examples: [
      {
        en: 'She has followed a balanced diet for two years.',
        vi: 'Cô ấy đã ăn uống cân bằng được hai năm rồi (và hiện vẫn đang ăn).',
        note: 'Present Perfect: kéo dài tới hiện tại',
      },
      {
        en: 'He started working out at the gym last month.',
        vi: 'Anh ấy đã bắt đầu tập gym vào tháng trước.',
        note: 'Past Simple: có mốc "last month"',
      },
      {
        en: 'Have you ever suffered from food poisoning?',
        vi: 'Bạn đã từng bị ngộ độc thực phẩm bao giờ chưa?',
        note: 'Present Perfect: hỏi trải nghiệm',
      },
    ],
    comparison: {
      leftHeader: 'Present Perfect (have/has + V3/ed)',
      rightHeader: 'Past Simple (V2/ed)',
      rows: [
        {
          criterion: 'Thời gian xảy ra',
          left: 'Không xác định rõ mốc thời gian hoặc kéo dài tới hiện tại',
          right: 'Xác định rõ ràng trong quá khứ (yesterday, ago, in 2019)',
        },
        {
          criterion: 'Trạng thái hiện tại',
          left: 'Còn liên quan hoặc còn tiếp diễn ở hiện tại',
          right: 'Đã kết thúc hoàn toàn, không còn ở hiện tại',
        },
        {
          criterion: 'Với "for + thời gian"',
          left: 'Hành động vẫn đang tiếp tục (I have lived here for 5 years.)',
          right: 'Hành động đã chấm dứt (I lived there for 5 years, then moved.)',
        },
        {
          criterion: 'Câu hỏi thời điểm',
          left: 'Dùng "How long...?"',
          right: 'Dùng "When...?"',
        },
      ],
    },
    commonMistakes: [
      {
        wrong: 'I have seen that health documentary yesterday.',
        correct: 'I saw that health documentary yesterday.',
        reason: 'Có mốc thời gian xác định "yesterday" nên bắt buộc chia Past Simple, không dùng Present Perfect.',
      },
      {
        wrong: 'She works out here since 2022.',
        correct: 'She has worked out here since 2022.',
        reason: 'Có "since + mốc thời gian" diễn tả sự kéo dài đến hiện tại nên phải dùng Present Perfect.',
      },
    ],
    quickMemo:
      'Có mốc thời gian đã qua (yesterday, ago, last, in 2020, When) -> Quá khứ đơn. Có since, for (vẫn tiếp diễn), already, yet, just, ever, never, so far -> Hiện tại hoàn thành.',
  },
  {
    id: 'g-u1-superlative',
    unit: 1,
    title: 'Superlative Comparison (So sánh hơn nhất)',
    definition:
      'So sánh hơn nhất dùng để so sánh một người, vật hoặc sự việc với toàn bộ nhóm (từ 3 đối tượng trở lên), nhằm chỉ ra mức độ cao nhất hoặc thấp nhất.',
    formulas: [
      'Tính từ/Trạng từ ngắn (1 âm tiết, hoặc 2 âm tiết tận cùng -y, -le, -ow, -er): S + V + the + adj/adv-est + (in/of + nhóm)',
      'Tính từ/Trạng từ dài (từ 2 âm tiết trở lên): S + V + the most + adj/adv + (in/of + nhóm)',
      'Bất quy tắc: good/well -> the best | bad/badly -> the worst | far -> the farthest/furthest | many/much -> the most | little -> the least',
    ],
    usages: [
      'Dùng "in" trước danh từ chỉ nơi chốn, tổ chức, tập thể số ít (in the class, in the world, in my family).',
      'Dùng "of" trước danh từ số nhiều hoặc cụm thời gian (of the three habits, of all students, of the year).',
      'Thường đi kèm mệnh đề Present Perfect với "ever" (This is the healthiest meal I have ever eaten.).',
    ],
    signals: ['Nhóm từ 3 đối tượng trở lên, xuất hiện "the ... in/of", "... I have ever + V3/ed".'],
    examples: [
      {
        en: 'Drinking enough water is the simplest way to stay healthy.',
        vi: 'Uống đủ nước là cách đơn giản nhất để giữ sức khỏe.',
      },
      {
        en: 'Regular exercise is one of the most effective treatments for stress.',
        vi: 'Tập thể dục đều đặn là một trong những cách điều trị căng thẳng hiệu quả nhất.',
      },
      {
        en: 'This is the best balanced diet plan I have ever tried.',
        vi: 'Đây là kế hoạch ăn uống cân bằng tốt nhất tôi từng thử.',
      },
    ],
    comparison: {
      leftHeader: 'Short Adj/Adv (Ngắn)',
      rightHeader: 'Long Adj/Adv (Dài)',
      rows: [
        {
          criterion: 'Cấu trúc',
          left: 'the + adj/adv-est (tallest, fastest, happiest)',
          right: 'the most + adj/adv (most nutritious, most carefully)',
        },
        {
          criterion: 'Quy tắc chính tả',
          left: 'Tận cùng -y đổi thành -iest (healthy -> healthiest); CVC gấp đôi phụ âm (big -> biggest)',
          right: 'Giữ nguyên gốc từ, thêm "the most" ở phía trước',
        },
      ],
    },
    commonMistakes: [
      {
        wrong: 'She is the most healthiest person in my family.',
        correct: 'She is the healthiest person in my family.',
        reason: 'Không dùng đồng thời cả "most" và đuôi "-est" trong cùng một tính từ.',
      },
      {
        wrong: 'Sleeping 4 hours a day is the baddest habit.',
        correct: 'Sleeping 4 hours a day is the worst habit.',
        reason: '"bad" là tính từ bất quy tắc, dạng so sánh nhất là "the worst".',
      },
    ],
    quickMemo:
      'Luôn có "the" trước so sánh hơn nhất; không ghép "most + -est"; nhớ 5 cặp bất quy tắc good-best, bad-worst, far-farthest/furthest, much/many-most, little-least.',
  },

  // ==================== UNIT 2 ====================
  {
    id: 'g-u2-modals',
    unit: 2,
    title: 'Modal Verbs: Must / Have to & Should (Động từ khuyết thiếu)',
    definition:
      'Động từ khuyết thiếu dùng để diễn đạt sự bắt buộc, quy định, điều cấm đoán, sự không cần thiết hoặc lời khuyên trong giao tiếp và quy tắc gia đình.',
    formulas: [
      'Must: S + must + V0 | Phủ định: S + mustn’t + V0 (CẤM)',
      'Have to: S + have/has + to + V0 | Phủ định: S + don’t/doesn’t + have to + V0 (KHÔNG CẦN THIẾT)',
      'Should: S + should + V0 | Phủ định: S + shouldn’t + V0 (KHUYÊN KHÔNG NÊN)',
    ],
    usages: [
      'Must: Nghĩa vụ xuất phát từ cảm nhận chủ quan của người nói, hoặc quy định nội bộ/luật lệ trang trọng (I must respect my parents).',
      'Have to: Nghĩa vụ bắt buộc do hoàn cảnh, nội quy, luật pháp bên ngoài áp đặt (Students have to follow school rules).',
      'Mustn’t: Cấm đoán tuyệt đối — không được phép làm điều gì.',
      'Don’t / Doesn’t have to: Không bắt buộc, không cần thiết — người nghe có thể chọn làm hoặc không.',
      'Should / Shouldn’t: Đưa ra lời khuyên, gợi ý nhẹ nhàng điều nên hoặc không nên làm để giảm xung đột thế hệ.',
    ],
    examples: [
      {
        en: 'I must spend more time talking with my grandparents.',
        vi: 'Tôi tự thấy mình phải dành nhiều thời gian nói chuyện với ông bà hơn (ý thức chủ quan).',
      },
      {
        en: 'Teenagers have to be home before 10 p.m. because of their parents’ rule.',
        vi: 'Thanh thiếu niên phải về nhà trước 10 giờ tối vì quy định của cha mẹ (bắt buộc từ bên ngoài).',
      },
      {
        en: 'You mustn’t use your phone during family dinner.',
        vi: 'Bạn không được phép dùng điện thoại trong bữa cơm gia đình (cấm).',
      },
      {
        en: 'You don’t have to wake up early tomorrow because it’s Sunday.',
        vi: 'Bạn không cần phải dậy sớm ngày mai vì là Chủ nhật (không bắt buộc).',
      },
    ],
    comparison: {
      leftHeader: "Must / Mustn't",
      rightHeader: "Have to / Don't have to",
      rows: [
        {
          criterion: 'Nguồn gốc nghĩa vụ (Khẳng định)',
          left: 'Chủ quan từ người nói tự thấy cần thiết',
          right: 'Khách quan từ quy tắc, hoàn cảnh, người khác yêu cầu',
        },
        {
          criterion: 'Nghĩa phủ định (Cực kỳ quan trọng)',
          left: "mustn't = CẤM (không được phép làm)",
          right: "don't have to = KHÔNG CẦN (không bắt buộc)",
        },
        {
          criterion: 'Chia thì & Ngôi',
          left: 'Không đổi dạng; quá khứ nghĩa vụ phải mượn "had to"',
          right: 'Chia theo chủ ngữ và thì (has to, had to, will have to)',
        },
      ],
    },
    commonMistakes: [
      {
        wrong: 'You mustn’t buy me a gift; just your presence is enough.',
        correct: 'You don’t have to buy me a gift; just your presence is enough.',
        reason: 'Ý câu là "không cần thiết" chứ không phải "cấm đoán".',
      },
      {
        wrong: 'Parents should to listen to their teenagers’ opinions.',
        correct: 'Parents should listen to their teenagers’ opinions.',
        reason: 'Sau modal verbs (must, should, mustn’t, shouldn’t) luôn là V0 (không có "to").',
      },
    ],
    quickMemo:
      "Must = tự thấy phải làm | Have to = quy định bắt làm | Mustn't = CẤM | Don't have to = KHÔNG CẦN | Should/Shouldn't = NÊN/KHÔNG NÊN.",
  },

  // ==================== UNIT 3 ====================
  {
    id: 'g-u3-stative-action',
    unit: 3,
    title: 'Stative Verbs vs. Action Verbs & 7 Động từ lưỡng tính',
    definition:
      'Action Verbs (động từ hành động) diễn tả hoạt động có thể nhìn thấy hoặc hành động có chủ đích, dùng được cả ở thì đơn và tiếp diễn. Stative Verbs (động từ trạng thái) diễn tả suy nghĩ, cảm xúc, sở hữu, giác quan, thường KHÔNG chia ở thì tiếp diễn.',
    formulas: [
      'Stative Verbs (luôn chia thì đơn): know, understand, believe, love, hate, prefer, want, belong, own, consist, seem...',
      '7 động từ có cả nghĩa Stative (đơn) & Action (tiếp diễn): think, feel, taste, smell, have, look, appear.',
    ],
    usages: [
      'Nhóm nhận thức/quan điểm: know, believe, understand, remember, forget, agree.',
      'Nhóm cảm xúc/mong muốn: love, like, hate, prefer, want, need, wish.',
      'Nhóm sở hữu: have, own, possess, belong to, contain, include.',
      '7 động từ đặc biệt: Chia thì đơn khi chỉ trạng thái/tính chất vốn có; chia thì tiếp diễn (V-ing) khi chỉ hành động có chủ ý đang diễn ra.',
    ],
    examples: [
      {
        en: 'I think smart cities will improve our quality of life.',
        vi: 'Tôi nghĩ rằng thành phố thông minh sẽ cải thiện chất lượng sống (quan điểm -> Stative).',
      },
      {
        en: 'We are thinking about moving to an eco-friendly apartment.',
        vi: 'Chúng tôi đang cân nhắc chuyển đến căn hộ thân thiện môi trường (suy nghĩ/cân nhắc -> Action).',
      },
      {
        en: 'The roof garden smells wonderful after the rain.',
        vi: 'Khu vườn trên mái có mùi thật dễ chịu sau cơn mưa (mùi tự nhiên -> Stative).',
      },
      {
        en: 'She is smelling the fresh flowers on the balcony.',
        vi: 'Cô ấy đang ngửi những bông hoa tươi trên ban công (hành động ngửi -> Action).',
      },
    ],
    comparison: {
      leftHeader: 'Nghĩa Trạng thái (Stative — Chia đơn)',
      rightHeader: 'Nghĩa Hành động (Action — Chia V-ing được)',
      rows: [
        {
          criterion: 'think',
          left: 'nghĩ là, cho rằng (I think it’s great.)',
          right: 'đang suy nghĩ, cân nhắc (I’m thinking about the plan.)',
        },
        {
          criterion: 'feel',
          left: 'cảm thấy / có cảm giác (The air feels cool.)',
          right: 'sờ, chạm, cảm nhận chủ đích (He’s feeling the wall.)',
        },
        {
          criterion: 'taste',
          left: 'có vị (The dish tastes spicy.)',
          right: 'nếm thử (The chef is tasting the soup.)',
        },
        {
          criterion: 'smell',
          left: 'có mùi (The street smells fresh.)',
          right: 'ngửi (The dog is smelling the bag.)',
        },
        {
          criterion: 'have',
          left: 'có, sở hữu (The city has smart buses.)',
          right: 'đang ăn, uống, tắm, trải qua (We’re having lunch.)',
        },
        {
          criterion: 'look',
          left: 'trông có vẻ (The skyline looks modern.)',
          right: 'nhìn vào (She’s looking at the city map.)',
        },
        {
          criterion: 'appear',
          left: 'dường như, có vẻ (He appears tired.)',
          right: 'xuất hiện, trình diễn (The mayor is appearing on TV.)',
        },
      ],
    },
    commonMistakes: [
      {
        wrong: 'I am knowing the answer to this urban planning question.',
        correct: 'I know the answer to this urban planning question.',
        reason: '"know" là động từ trạng thái thuần túy, không bao giờ chia ở thì tiếp diễn.',
      },
      {
        wrong: 'This apartment is having three bedrooms.',
        correct: 'This apartment has three bedrooms.',
        reason: '"have" mang nghĩa sở hữu thì không chia tiếp diễn.',
      },
    ],
    quickMemo:
      'Nhớ 7 động từ biến hình: THINK - FEEL - TASTE - SMELL - HAVE - LOOK - APPEAR. Hỏi: "Chủ ngữ có đang chủ động làm gì không?" -> Có: Action (V-ing); Không (tính chất/quan điểm/sở hữu): Stative (Simple).',
  },
  {
    id: 'g-u3-linking',
    unit: 3,
    title: 'Linking Verbs vs. Action Verbs (Động từ nối & Động từ hành động)',
    definition:
      'Linking Verbs (động từ nối) không diễn tả hành động mà kết nối chủ ngữ với Tính từ (Adjective) hoặc Danh từ để mô tả trạng thái, tính chất của chủ ngữ. Action Verbs diễn tả hành động và được bổ nghĩa bởi Trạng từ (Adverb).',
    formulas: [
      'Linking Verb: S + Linking Verb (be, become, seem, look, sound, taste, smell, feel, remain, stay, grow, turn) + Adjective',
      'Action Verb: S + Action Verb + (Object) + Adverb',
    ],
    usages: [
      'Linking Verbs thường gặp: be, become, seem, appear, look, sound, smell, taste, feel, remain, stay, get, grow, turn.',
      'Mẹo kiểm tra Linking Verb: Thử thay động từ đó bằng "be" (is/are/was/were) — nếu câu vẫn giữ nguyên cấu trúc mô tả chủ ngữ thì đó là Linking Verb -> theo sau bởi Tính từ (Adj).',
      'Nếu động từ miêu tả CÁCH THỨC chủ ngữ thực hiện hành động (nhìn kỹ, lái xe cẩn thận, vận hành trơn tru) -> đó là Action Verb -> dùng Trạng từ (Adv).',
    ],
    examples: [
      {
        en: 'The future city looks clean and sustainable.',
        vi: 'Thành phố tương lai trông sạch sẽ và bền vững (Linking Verb + Adj).',
      },
      {
        en: 'Automated trains operate smoothly and safely.',
        vi: 'Tàu tự động vận hành trơn tru và an toàn (Action Verb + Adv).',
      },
      {
        en: 'The air quality remains good thanks to roof gardens.',
        vi: 'Chất lượng không khí vẫn tốt nhờ các khu vườn trên mái (Linking Verb + Adj).',
      },
    ],
    comparison: {
      leftHeader: 'Linking Verbs',
      rightHeader: 'Action Verbs',
      rows: [
        {
          criterion: 'Chức năng',
          left: 'Nối chủ ngữ với từ miêu tả tính chất/trạng thái của chủ ngữ',
          right: 'Diễn tả hành động thể chất hoặc tinh thần do chủ ngữ thực hiện',
        },
        {
          criterion: 'Từ theo sau bổ nghĩa',
          left: 'Tính từ (Adjective): happy, modern, delicious, calm',
          right: 'Trạng từ (Adverb): happily, carefully, smoothly, quickly',
        },
        {
          criterion: 'Ví dụ đối chiếu',
          left: 'She looked calm during the presentation.',
          right: 'She looked calmly at the audience.',
        },
      ],
    },
    commonMistakes: [
      {
        wrong: 'The urban park looks peacefully in the morning.',
        correct: 'The urban park looks peaceful in the morning.',
        reason: '"looks" ở đây là Linking Verb mô tả công viên (looks = is), phải dùng tính từ "peaceful", không dùng trạng từ "peacefully".',
      },
    ],
    quickMemo:
      'Linking Verb + TÍNH TỪ (Adj) | Action Verb + TRẠNG TỪ (Adv). Thử thay bằng "to be": hợp nghĩa -> dùng Adj!',
  },

  // ==================== UNIT 4 ====================
  {
    id: 'g-u4-gerunds',
    unit: 4,
    title: 'Gerunds (Danh động từ V-ing & 4 Chức năng + 8 Động từ bắt buộc)',
    definition:
      'Gerund (Danh động từ) là dạng V-ing của động từ nhưng hoạt động như một danh từ trong câu. Gerund có thể đứng ở vị trí chủ ngữ, bổ ngữ hoặc tân ngữ.',
    formulas: [
      '1. Làm Chủ ngữ (Subject): V-ing + ... + V(số ít) (Building ASEAN unity takes effort.)',
      '2. Làm Bổ ngữ sau "be" (Complement): S + be + V-ing (Her goal is volunteering in Laos.)',
      '3. Làm Tân ngữ sau động từ (Object of verb): S + V + V-ing (They enjoy learning about culture.)',
      '4. Làm Tân ngữ sau giới từ (Object of preposition): Prep (in/on/at/of/for/about/by/without/to*) + V-ing',
    ],
    usages: [
      'Chức năng 1 — Chủ ngữ: Diễn tả một hoạt động, động từ chính theo sau luôn chia SỐ ÍT (is, was, helps, requires).',
      'Chức năng 2 — Bổ ngữ sau động từ to be: Giải thích, định nghĩa chủ ngữ là hoạt động gì (tránh nhầm với thì tiếp diễn).',
      'Chức năng 3 — Tân ngữ sau 8 động từ trọng tâm trong đề cương: Admit (thừa nhận), Avoid (tránh), Deny (phủ nhận), Enjoy (thích), Finish (hoàn thành), Mind (phiền/ngại), Postpone (trì hoãn), Suggest (đề nghị).',
      'Chức năng 4 — Tân ngữ sau giới từ: Tất cả giới từ và cụm động từ có giới từ (participate in, be keen on, look forward to, apologize for, succeed in, insist on, thank for) đều theo sau bởi V-ing.',
    ],
    signals: [
      '8 động từ + V-ing: Admit, Avoid, Deny, Enjoy, Finish, Mind, Postpone, Suggest.',
      'Giới từ đặc biệt kết thúc bằng "to": look forward to, be used to, get used to, object to, be devoted to + V-ing.',
    ],
    examples: [
      {
        en: 'Joining the ASEAN Youth Programme helps students gain confidence.',
        vi: 'Việc tham gia Chương trình Thanh niên ASEAN giúp học sinh tự tin hơn (Làm chủ ngữ).',
      },
      {
        en: 'My favourite cultural activity is performing bamboo dancing.',
        vi: 'Hoạt động văn hóa yêu thích của tôi là biểu diễn múa sạp (Làm bổ ngữ sau to be).',
      },
      {
        en: 'The organizers postponed holding the outdoor parade due to heavy rain.',
        vi: 'Ban tổ chức đã hoãn tổ chức cuộc diễu hành ngoài trời vì mưa lớn (Sau động từ postpone).',
      },
      {
        en: 'Vietnamese delegates look forward to meeting friends from Singapore.',
        vi: 'Các đại biểu Việt Nam mong chờ gặp gỡ bạn bè từ Singapore (Sau giới từ "to").',
      },
    ],
    comparison: {
      leftHeader: '8 Động từ + V-ing (Đề cương)',
      rightHeader: 'Nghĩa & Lưu ý sử dụng',
      rows: [
        { criterion: 'Admit / Deny', left: 'admit + V-ing / deny + V-ing', right: 'Thừa nhận / Phủ nhận đã làm gì' },
        { criterion: 'Avoid / Mind', left: 'avoid + V-ing / mind + V-ing', right: 'Tránh / Phiền, ngại làm gì' },
        { criterion: 'Enjoy / Finish', left: 'enjoy + V-ing / finish + V-ing', right: 'Thích thú / Hoàn thành việc gì' },
        { criterion: 'Postpone / Suggest', left: 'postpone + V-ing / suggest + V-ing', right: 'Trì hoãn / Đề nghị cùng làm gì' },
      ],
    },
    commonMistakes: [
      {
        wrong: 'Learning about ASEAN member countries are very interesting.',
        correct: 'Learning about ASEAN member countries is very interesting.',
        reason: 'Chủ ngữ là danh động từ "Learning" -> động từ phải chia số ít "is".',
      },
      {
        wrong: 'She suggested to visit the ASEAN Cultural Exhibition.',
        correct: 'She suggested visiting the ASEAN Cultural Exhibition.',
        reason: '"suggest" đi với V-ing (hoặc that + S + should V0), không dùng "suggest + to V".',
      },
    ],
    quickMemo:
      'Mẹo nhớ 8 động từ + V-ing: "A-A-D-E-F-M-P-S" (Admit, Avoid, Deny, Enjoy, Finish, Mind, Postpone, Suggest). Và sau MỌI giới từ (kể cả look forward to) luôn là V-ing!',
  },

  // ==================== UNIT 5 ====================
  {
    id: 'g-u5-participle',
    unit: 5,
    title: 'Present Participle Clauses (V-ing) & Past Participle Clauses (V3/ed)',
    definition:
      'Mệnh đề phân từ là mệnh đề rút gọn giúp câu văn súc tích hơn khi hai mệnh đề có CÙNG CHỦ NGỮ. Hiện tại phân từ (V-ing) mang nghĩa chủ động; Quá khứ phân từ (V3/ed) mang nghĩa bị động.',
    formulas: [
      'Present Participle Clause (Chủ động): (Not) + V-ing ..., S + V ...',
      'Past Participle Clause (Bị động): (Not) + V3/ed ..., S + V ...',
    ],
    usages: [
      'Giải thích LÝ DO (Reason — thay cho Because/Since/As): Knowing the danger of CO2, we use public transport. / Damaged by storms, the village needed aid.',
      'Diễn tả HÀNH ĐỘNG ĐỒNG THỜI hoặc kế tiếp ngay (Simultaneous actions — thay cho While/When): Walking along the beach, volunteers picked up plastic.',
      'Diễn tả ĐIỀU KIỆN (Condition — thay cho If, thường dùng Past Participle mang nghĩa bị động): Used efficiently, solar energy can power whole cities. (= If it is used efficiently...)',
    ],
    signals: [
      'Hai vế câu phân cách bằng dấu phẩy (,). Chủ ngữ vế chính quyết định dạng V-ing (chủ động) hay V3/ed (bị động).',
    ],
    examples: [
      {
        en: 'Burning fossil fuels, power plants release large amounts of CO2.',
        vi: 'Đốt nhiên liệu hóa thạch, các nhà máy điện thải ra lượng lớn CO2 (Chủ động - hành động đồng thời/lý do).',
      },
      {
        en: 'Burned for energy, coal produces harmful greenhouse gases.',
        vi: 'Khi bị đốt để tạo năng lượng, than đá sinh ra khí nhà kính độc hại (Bị động - điều kiện/thời gian).',
      },
      {
        en: 'Not knowing how to recycle properly, many residents throw everything together.',
        vi: 'Vì không biết phân loại rác đúng cách, nhiều cư dân vứt chung mọi thứ (Phủ định: Not + V-ing).',
      },
      {
        en: 'Faced with severe droughts, farmers had to change their crops.',
        vi: 'Đối mặt với hạn hán nghiêm trọng, nông dân phải đổi giống cây trồng (Bị động: Faced with...).',
      },
    ],
    comparison: {
      leftHeader: 'Present Participle Clause (V-ing)',
      rightHeader: 'Past Participle Clause (V3/ed)',
      rows: [
        {
          criterion: 'Ngữ nghĩa (Voice)',
          left: 'CHỦ ĐỘNG (Chủ ngữ tự thực hiện hành động)',
          right: 'BỊ ĐỘNG (Chủ ngữ chịu sự tác động)',
        },
        {
          criterion: 'Mục đích rút gọn phổ biến',
          left: 'Lý do chủ động, hai hành động đồng thời / liên tiếp',
          right: 'Lý do bị động, điều kiện bị động (If + bị động)',
        },
        {
          criterion: 'Dạng phủ định',
          left: 'Not + V-ing (Not wanting to pollute...)',
          right: 'Not + V3/ed (Not treated carefully...)',
        },
      ],
    },
    commonMistakes: [
      {
        wrong: 'Cutting down for farmland, tropical forests disappear rapidly.',
        correct: 'Cut down for farmland, tropical forests disappear rapidly.',
        reason: 'Rừng nhiệt đới (tropical forests) BỊ chặt hạ -> mang nghĩa bị động -> phải dùng Past Participle "Cut down" (V3), không dùng "Cutting".',
      },
      {
        wrong: 'Driving to work every day, air pollution gets worse.',
        correct: 'Driving to work every day, commuters make air pollution worse.',
        reason: 'Chủ ngữ sau dấu phẩy phải là người/vật thực hiện hành động "driving" (commuters), không thể là "air pollution".',
      },
    ],
    quickMemo:
      'Bước 1: Nhìn chủ ngữ ngay sau dấu phẩy. Bước 2: Hỏi chủ ngữ ĐÓ tự làm (V-ing) hay bị/được làm (V3/ed). Phủ định đặt "Not" ngay đầu câu!',
  },
];

export const GRAMMAR_FLASHCARDS: GrammarFlashcard[] = [
  {
    id: 'gf-1',
    unit: 1,
    topic: 'Present Perfect',
    question: 'Công thức và 5 dấu hiệu nhận biết phổ biến của thì Present Perfect là gì?',
    answer: 'S + have/has + V3/ed. Dấu hiệu: since + mốc thời gian, for + khoảng thời gian, already, yet, just, ever, never, so far.',
    example: 'She has worked out regularly since 2023.',
  },
  {
    id: 'gf-2',
    unit: 1,
    topic: 'Past Simple vs Present Perfect',
    question: 'Khi câu có "for 5 years" thì khi nào dùng Past Simple, khi nào dùng Present Perfect?',
    answer: 'Dùng Present Perfect nếu hành động vẫn tiếp diễn đến hiện tại; dùng Past Simple nếu hành động đã chấm dứt hoàn toàn trong quá khứ.',
    example: 'I lived in Hue for 5 years (now I live in Da Nang). vs. I have lived here for 5 years (still here).',
  },
  {
    id: 'gf-3',
    unit: 1,
    topic: 'Superlative',
    question: 'Các tính từ bất quy tắc trong so sánh hơn nhất: good, bad, far, many/much, little?',
    answer: 'good -> the best | bad -> the worst | far -> the farthest/furthest | many/much -> the most | little -> the least.',
    example: 'Smoking is the worst habit for your lungs.',
  },
  {
    id: 'gf-4',
    unit: 2,
    topic: "Mustn't vs Don't have to",
    question: "Phân biệt sự khác nhau về nghĩa giữa \"mustn't\" và \"don't have to\"?",
    answer: "mustn't = CẤM (không được phép làm); don't have to = KHÔNG CẦN THIẾT (không bắt buộc, làm hay không tùy ý).",
    example: "You mustn't lie to your parents. / You don't have to cook tonight.",
  },
  {
    id: 'gf-5',
    unit: 2,
    topic: 'Must vs Have to',
    question: 'Sự khác biệt giữa "must" và "have to" về nguồn gốc nghĩa vụ và cách chia thì?',
    answer: 'Must = nghĩa vụ chủ quan từ người nói, không chia quá khứ/tương lai. Have to = nghĩa vụ khách quan do quy tắc/hoàn cảnh, chia được has/had/will have to.',
    example: 'I must call grandma tonight. / Students had to wear uniforms yesterday.',
  },
  {
    id: 'gf-6',
    unit: 2,
    topic: 'Should / Shouldn’t',
    question: 'Khi nào dùng "should / shouldn’t" thay cho "must / mustn’t"?',
    answer: 'Dùng should/shouldn’t khi đưa ra lời khuyên, đề xuất thiện chí (nên/không nên), không mang tính ép buộc hay cấm đoán.',
    example: 'Parents should listen patiently to understand their teens.',
  },
  {
    id: 'gf-7',
    unit: 3,
    topic: 'Stative Verbs',
    question: 'Kể tên 7 động từ có thể vừa là Stative (chia đơn) vừa là Action (chia V-ing)?',
    answer: 'think, feel, taste, smell, have, look, appear.',
    example: 'The soup tastes great (Stative). / The chef is tasting the soup (Action).',
  },
  {
    id: 'gf-8',
    unit: 3,
    topic: 'Linking Verbs vs Action Verbs',
    question: 'Sau Linking Verbs dùng loại từ nào? Sau Action Verbs dùng loại từ nào?',
    answer: 'Linking Verbs + Tính từ (Adjective) để mô tả chủ ngữ; Action Verbs + Trạng từ (Adverb) để mô tả cách thức hành động.',
    example: 'The city looks modern (Adj). / Traffic moves smoothly (Adv).',
  },
  {
    id: 'gf-9',
    unit: 3,
    topic: '7 Dual-Meaning Verbs',
    question: 'Phân biệt "I think..." và "I am thinking about..."?',
    answer: '"I think..." diễn tả quan điểm/ý kiến cá nhân (Stative). "I am thinking about..." diễn tả hành động đang suy nghĩ/cân nhắc (Action).',
    example: 'I think solar energy is smart. / I’m thinking about buying an e-bike.',
  },
  {
    id: 'gf-10',
    unit: 4,
    topic: 'Gerund Functions',
    question: 'Liệt kê 4 chức năng chính của Gerund (V-ing) trong câu?',
    answer: '1. Chủ ngữ (chia động từ số ít); 2. Bổ ngữ sau to be; 3. Tân ngữ sau động từ; 4. Tân ngữ sau giới từ.',
    example: 'Volunteering is rewarding. / She is keen on joining ASEAN camps.',
  },
  {
    id: 'gf-11',
    unit: 4,
    topic: '8 Verbs + V-ing',
    question: 'Nêu 8 động từ trong đề cương theo sau bắt buộc là V-ing (A-A-D-E-F-M-P-S)?',
    answer: 'Admit, Avoid, Deny, Enjoy, Finish, Mind, Postpone, Suggest.',
    example: 'He denied breaking the rule and suggested holding another meeting.',
  },
  {
    id: 'gf-12',
    unit: 4,
    topic: 'Preposition "to" + V-ing',
    question: 'Tại sao sau "look forward to" phải dùng V-ing chứ không dùng V0?',
    answer: 'Vì "to" trong "look forward to" là giới từ (preposition), mà sau giới từ luôn dùng danh từ hoặc danh động từ V-ing.',
    example: 'We look forward to welcoming ASEAN delegates to Hanoi.',
  },
  {
    id: 'gf-13',
    unit: 5,
    topic: 'Participle Clauses',
    question: 'Điều kiện bắt buộc để rút gọn câu dùng Participle Clause (V-ing / V3/ed) là gì?',
    answer: 'Hai mệnh đề phải có CÙNG CHỦ NGỮ. Chủ động dùng V-ing (Present Participle); Bị động dùng V3/ed (Past Participle).',
    example: 'Faced with floods, the town built higher barriers. (= Because the town was faced...)',
  },
  {
    id: 'gf-14',
    unit: 5,
    topic: 'Participle Clause Functions',
    question: 'Mệnh đề phân từ diễn tả 3 mối quan hệ ý nghĩa chính nào?',
    answer: '1. Lý do (Reason); 2. Hành động đồng thời (Simultaneous actions); 3. Điều kiện (Condition - thường dùng Past Participle bị động).',
    example: 'Used wisely, clean energy will cut emissions. (Condition: If it is used wisely...)',
  },
];
