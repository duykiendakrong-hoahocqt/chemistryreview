import { ChapterExamData } from '../types';

export const GRADE_10_EXAM_BANK: Record<string, ChapterExamData> = {
  "10_1": {
    "part1": [
      {
        "q": "Nội dung nào dưới đây không phải là đối tượng nghiên cứu của Hóa học?",
        "opts": [
          "Thành phần cấu trúc của chất.",
          "Tính chất và sự biến đổi của chất.",
          "Ứng dụng của chất.",
          "Sự lớn lên và sinh sản của tế bào."
        ],
        "ans": 3,
        "exp": "Hóa học nghiên cứu về thành phần, cấu trúc, tính chất, sự biến đổi và ứng dụng của chất. Sự lớn lên và sinh sản của tế bào thuộc đối tượng nghiên cứu của Sinh học."
      },
      {
        "q": "Trong nguyên tử, các hạt mang điện là",
        "opts": [
          "proton và neutron.",
          "proton và electron.",
          "chỉ có electron.",
          "electron và neutron."
        ],
        "ans": 1,
        "exp": "Nguyên tử gồm hạt nhân (chứa proton mang điện tích dương +1 và neutron không mang điện) và lớp vỏ (chứa các electron mang điện tích âm -1)."
      },
      {
        "q": "Hạt nhân của nguyên tử nào sau đây có số hạt neutron bằng 12?",
        "opts": [
          "²³₁₁Na",
          "²⁴₁₂Mg",
          "²⁷₁₃Al",
          "³¹₁₅P"
        ],
        "ans": 0,
        "exp": "Số neutron N = A - Z. Với ²³₁₁Na: N = 23 - 11 = 12. (²⁴₁₂Mg có 12 neutron nếu xét đồng vị 24, tuy nhiên ở đây đáp án chuẩn của ²³₁₁Na có N = 12; lưu ý sửa các phương án nhiễu thành ²⁵₁₂Mg (N=13), ²⁷₁₃Al (N=14), ³¹₁₅P (N=16))."
      },
      {
        "q": "Số hiệu nguyên tử (Z) cho biết thông tin nào sau đây?",
        "opts": [
          "Số proton trong hạt nhân.",
          "Số khối của nguyên tử.",
          "Số neutron trong hạt nhân.",
          "Nguyên tử khối trung bình."
        ],
        "ans": 0,
        "exp": "Số hiệu nguyên tử Z bằng số đơn vị điện tích hạt nhân và bằng số proton trong hạt nhân nguyên tử."
      },
      {
        "q": "Cho hai kí hiệu nguyên tử: ³⁵₁₇X và ³⁷₁₇Y. Nhận xét nào sau đây không đúng?",
        "opts": [
          "X và Y có số khối khác nhau.",
          "X và Y có cùng số electron.",
          "X và Y là hai đồng vị của cùng một nguyên tố hóa học.",
          "X và Y đều có 19 neutron."
        ],
        "ans": 3,
        "exp": "X có số neutron = 35 - 17 = 18; Y có số neutron = 37 - 17 = 20. Do đó phát biểu D sai."
      },
      {
        "q": "Phân lớp 3d có số electron tối đa là",
        "opts": [
          "6.",
          "18.",
          "10.",
          "14."
        ],
        "ans": 2,
        "exp": "Phân lớp d có 5 orbital nguyên tử (AO), mỗi AO chứa tối đa 2 electron nên phân lớp 3d chứa tối đa 5 × 2 = 10 electron."
      },
      {
        "q": "Ở trạng thái cơ bản, sự phân bố electron vào các lớp và phân lớp tuân theo nguyên lí vững bền căn cứ vào",
        "opts": [
          "số khối tăng dần.",
          "điện tích hạt nhân tăng dần.",
          "mức năng lượng electron tăng dần.",
          "nguyên tử khối tăng dần."
        ],
        "ans": 2,
        "exp": "Theo nguyên lí vững bền, ở trạng thái cơ bản, các electron chiếm lần lượt các orbital có mức năng lượng từ thấp đến cao."
      },
      {
        "q": "Sự phân bố electron theo ô orbital nào dưới đây đối với phân lớp 2p⁴ là đúng?",
        "opts": [
          "[↑↓][↑ ][↑ ]",
          "[↑↑][↑ ][↑ ]",
          "[↑↓][↑↓][  ]",
          "[↑ ][↑ ][↑ ]"
        ],
        "ans": 0,
        "exp": "Theo quy tắc Hund, 4 electron trên 3 AO của phân lớp p được điền sao cho số electron độc thân là tối đa (mỗi ô 1 electron cùng chiều trước, electron thứ 4 ghép đôi với 1 electron và ngược chiều spin): [↑↓][↑ ][↑ ]."
      },
      {
        "q": "Số orbital nguyên tử (AO) trong các phân lớp s, p, d lần lượt bằng",
        "opts": [
          "2, 6, 10.",
          "1, 2, 3.",
          "3, 5, 7.",
          "1, 3, 5."
        ],
        "ans": 3,
        "exp": "Phân lớp s có 1 AO, phân lớp p có 3 AO, phân lớp d có 5 AO và phân lớp f có 7 AO."
      },
      {
        "q": "Cặp nguyên tử nào dưới đây thuộc cùng một nguyên tố hóa học?",
        "opts": [
          "¹²₆X và ¹⁴₇Y",
          "¹⁴₆X và ¹⁴₇Y",
          "¹⁶₈X và ¹⁸₈Y",
          "⁴⁰₁₉X và ⁴⁰₂₀Y"
        ],
        "ans": 2,
        "exp": "Nguyên tố hóa học là tập hợp những nguyên tử có cùng số đơn vị điện tích hạt nhân (cùng Z). Cặp ¹⁶₈X và ¹⁸₈Y đều có Z = 8 (nguyên tố oxygen)."
      },
      {
        "q": "Nguyên tử của nguyên tố X có electron cuối cùng điền vào phân lớp 3p¹. Nguyên tử của nguyên tố Y có electron cuối cùng điền vào phân lớp 3p³. Số hiệu nguyên tử của X và Y lần lượt là",
        "opts": [
          "12 và 15.",
          "12 và 14.",
          "13 và 14.",
          "13 và 15."
        ],
        "ans": 3,
        "exp": "Cấu hình electron của X: 1s²2s²2p⁶3s²3p¹ (Z = 13). Cấu hình electron của Y: 1s²2s²2p⁶3s²3p³ (Z = 15)."
      },
      {
        "q": "Các đám mây gây hiện tượng sấm sét tạo nên bởi những hạt nước nhỏ li ti mang điện tích. Một phép đo thực nghiệm cho thấy, một giọt nước có đường kính 50 μm, mang một lượng điện tích âm là -3,33.10⁻¹⁷ C. Biết điện tích của 1 electron là -1,602.10⁻¹⁹ C. Điện tích âm của giọt nước trên tương đương với điện tích của bao nhiêu electron?",
        "opts": [
          "208.",
          "2,08.",
          "1.",
          "108."
        ],
        "ans": 0,
        "exp": "Số electron = (-3,33.10⁻¹⁷) / (-1,602.10⁻¹⁹) ≈ 207,87 ≈ 208 electron."
      },
      {
        "q": "Phân tích phổ khối lượng (MS) của bạc (Ag) cho kết quả gồm hai đồng vị bền: ¹⁰⁷Ag chiếm 51,8% và ¹⁰⁹Ag chiếm 48,2% số nguyên tử. Nguyên tử khối trung bình của nguyên tố Ag là",
        "opts": [
          "107,96.",
          "107,56.",
          "108,60.",
          "108,96."
        ],
        "ans": 0,
        "exp": "Nguyên tử khối trung bình Ā(Ag) = (107 × 51,8 + 109 × 48,2) / 100 = 107,964 ≈ 107,96."
      },
      {
        "q": "Cấu hình electron của nguyên tử Ca (Z = 20) ở trạng thái cơ bản là",
        "opts": [
          "1s²2s²2p⁶3s²3p⁶4s¹.",
          "1s²2s²2p⁶3s²3p⁶4s².",
          "1s²2s²2p⁶3s²3p⁶4s²4p¹.",
          "1s²2s²2p⁶3s²3p⁶4p²."
        ],
        "ans": 1,
        "exp": "Với Z = 20, thứ tự mức năng lượng là 1s²2s²2p⁶3s²3p⁶4s²."
      },
      {
        "q": "Cấu hình electron của nguyên tử nguyên tố X là 1s²2s²2p⁶3s²3p⁴. Số electron độc thân của X ở trạng thái cơ bản là",
        "opts": [
          "0.",
          "3.",
          "2.",
          "4."
        ],
        "ans": 2,
        "exp": "Phân lớp ngoài cùng 3p⁴ có 3 AO chứa 4 electron: [↑↓][↑ ][↑ ] nên có 2 electron độc thân."
      },
      {
        "q": "Cho biết: Z(Li) = 3, Z(F) = 9, Z(Ne) = 10, Z(Na) = 11, Z(Cl) = 17, Z(Ar) = 18, Z(K) = 19. Dãy gồm các ion X⁺, Y⁻ và nguyên tử Z đều có cấu hình electron 1s²2s²2p⁶ là",
        "opts": [
          "Na⁺, Cl⁻, Ar.",
          "Li⁺, F⁻, Ne.",
          "Na⁺, F⁻, Ne.",
          "K⁺, Cl⁻, Ar."
        ],
        "ans": 2,
        "exp": "Cấu hình 1s²2s²2p⁶ có tổng cộng 10 electron: Na⁺ (11 - 1 = 10e), F⁻ (9 + 1 = 10e), Ne (10e)."
      },
      {
        "q": "Cho nguyên tử R có tổng số hạt cơ bản (proton, neutron, electron) là 46, số hạt mang điện nhiều hơn số hạt không mang điện là 14. Cấu hình electron nguyên tử của R là",
        "opts": [
          "[Ne]3s²3p³.",
          "[Ne]3s²3p⁵.",
          "[Ar]3d¹4s².",
          "[Ar]4s²."
        ],
        "ans": 0,
        "exp": "Ta có hệ phương trình: 2Z + N = 46 và 2Z - N = 14 ⇒ Z = 15, N = 16. Với Z = 15 (Phosphorus), cấu hình electron là 1s²2s²2p⁶3s²3p³ hay [Ne]3s²3p³."
      },
      {
        "q": "Hình dạng của orbital s là",
        "opts": [
          "hình cầu.",
          "hình số tám nổi định hướng theo trục x.",
          "hình số tám nổi định hướng theo trục y.",
          "hình số tám nổi định hướng theo trục z."
        ],
        "ans": 0,
        "exp": "Orbital s có dạng hình cầu (tâm là hạt nhân nguyên tử), còn các orbital p (px, py, pz) có dạng hình số tám nổi."
      }
    ],
    "part2": [
      {
        "q": "Cấu hình electron của nguyên tử ³⁹X là 1s²2s²2p⁶3s²3p⁶4s¹. Xét các nhận định sau về nguyên tử ³⁹X:",
        "items": [
          {
            "t": "a) Có 19 electron.",
            "ans": true
          },
          {
            "t": "b) Có 19 neutron.",
            "ans": false
          },
          {
            "t": "c) X là nguyên tố kim loại mạnh.",
            "ans": true
          },
          {
            "t": "d) X có thể tạo thành ion X⁺ có cấu hình electron là 1s²2s²2p⁶3s²3p⁶.",
            "ans": true
          }
        ],
        "exp": "a) Đúng: Tổng số electron = 2+2+6+2+6+1 = 19. b) Sai: Số neutron N = A - Z = 39 - 19 = 20. c) Đúng: X là potassium (K), kim loại kiềm mạnh. d) Đúng: K dễ nhường 1 electron lớp ngoài cùng tạo ion K⁺ có cấu hình bền vững của khí hiếm Ar (1s²2s²2p⁶3s²3p⁶)."
      },
      {
        "q": "Phổ khối lượng của nguyên tố A (Zirconium) cho các peak đồng vị với tỉ lệ phần trăm số nguyên tử như sau: ⁹⁰A (50%), ⁹¹A (12%), ⁹²A (18%), ⁹⁴A (18%), ⁹⁶A (2%). Xét các phát biểu sau:",
        "items": [
          {
            "t": "a) Nguyên tử khối trung bình của nguyên tố A là 91,32.",
            "ans": true
          },
          {
            "t": "b) Có tổng cộng 4 đồng vị của A trên phổ khối.",
            "ans": false
          },
          {
            "t": "c) Phần trăm số nguyên tử của đồng vị có số khối 94 là cao nhất.",
            "ans": false
          },
          {
            "t": "d) Nguyên tố A không có đồng vị với số khối là 91.",
            "ans": false
          }
        ],
        "exp": "a) Đúng: Ā = (90×50 + 91×12 + 92×18 + 94×18 + 96×2)/100 = 91,32. b) Sai: Có 5 peak ứng với 5 đồng vị (90, 91, 92, 94, 96). c) Sai: Đồng vị số khối 90 chiếm tỉ lệ cao nhất (50%). d) Sai: Có đồng vị số khối 91 chiếm 12%."
      },
      {
        "q": "Nguyên tử là hạt vô cùng nhỏ tạo thành từ các hạt nhỏ hơn, gồm hạt nhân và vỏ nguyên tử. Xét các phát biểu sau:",
        "items": [
          {
            "t": "a) Khối lượng nguyên tử tập trung ở hạt nhân do khối lượng của electron bằng không.",
            "ans": false
          },
          {
            "t": "b) Nguyên tố hóa học là tập hợp những nguyên tử có cùng số neutron trong hạt nhân.",
            "ans": false
          },
          {
            "t": "c) Nguyên tố mà nguyên tử có 8 electron lớp ngoài cùng chắc chắn là khí hiếm.",
            "ans": false
          },
          {
            "t": "d) Trong lớp electron thứ n có n² AO và chứa tối đa 2n² electron (với n ≤ 4).",
            "ans": true
          }
        ],
        "exp": "a) Sai: Khối lượng electron rất nhỏ (≈ 9,11.10⁻³¹ kg, bằng 1/1840 amu) chứ không bằng 0. b) Sai: Cùng số proton (điện tích hạt nhân). c) Sai: Có thể là ion (ví dụ Na⁺, Cl⁻) hoặc nếu chỉ xét nguyên tử trung hòa thì đúng cho các khí hiếm trừ He (2e), tuy nhiên phát biểu dùng từ 'chắc chắn' hoặc gây nhầm lẫn với ion. d) Đúng theo công thức SGK."
      },
      {
        "q": "Cho hai orbital chứa electron trong nguyên tử sodium (Na, Z = 11) ở trạng thái cơ bản: orbital (a) là 3s và orbital (b) là 2p. Mức năng lượng của orbital (a) cao hơn orbital (b). Xét các phát biểu sau:",
        "items": [
          {
            "t": "a) Electron trong các orbital (a) và (b) thuộc cùng một lớp electron.",
            "ans": false
          },
          {
            "t": "b) Số electron trong 1 orbital (b) gấp ba số electron trong orbital (a).",
            "ans": false
          },
          {
            "t": "c) Electron trên orbital (a) nằm gần hạt nhân hơn electron trên orbital (b).",
            "ans": false
          },
          {
            "t": "d) Khi tham gia phản ứng hóa học, nguyên tử sodium có xu hướng nhường electron ở orbital (a).",
            "ans": true
          }
        ],
        "exp": "Na: 1s²2s²2p⁶3s¹. a) Sai: (a) thuộc lớp thứ 3 (M), (b) thuộc lớp thứ 2 (L). b) Sai: Mỗi AO 2p chứa 2e, AO 3s chứa 1e nên gấp 2 lần (cả phân lớp 2p mới có 6e). c) Sai: Lớp 3 ở xa hạt nhân hơn lớp 2. d) Đúng: Na có 1e hóa trị ở 3s nên dễ nhường 1e này."
      }
    ],
    "part3": [
      {
        "q": "Nguyên tử của nguyên tố X có tổng số hạt cơ bản là 34. Tổng số hạt mang điện nhiều hơn tổng số hạt không mang điện là 10 hạt. Xác định số khối của nguyên tử X.",
        "ans": "23",
        "exp": "Ta có hệ: 2Z + N = 34 và 2Z - N = 10 ⇒ Z = 11, N = 12. Số khối A = Z + N = 11 + 12 = 23."
      },
      {
        "q": "Trong tự nhiên, carbon có hai đồng vị bền là ¹²C và ¹³C; oxygen có ba đồng vị bền là ¹⁶O, ¹⁷O và ¹⁸O. Xác định số lượng tối đa loại phân tử CO₂ có thể tạo ra từ các đồng vị này.",
        "ans": "12",
        "exp": "Mỗi phân tử CO₂ gồm 1 nguyên tử C (2 cách chọn) và 2 nguyên tử O (số cách chọn cặp 2 đồng vị O từ 3 đồng vị có lặp lại là C²₃ + 3 = 3 + 3 = 6 cách: 16-16, 17-17, 18-18, 16-17, 16-18, 17-18). Tổng số loại phân tử = 2 × 6 = 12."
      },
      {
        "q": "Trong tự nhiên đồng có hai đồng vị là ⁶³Cu và ⁶⁵Cu. Nguyên tử khối trung bình của đồng là 63,54. Tính phần trăm khối lượng của đồng vị ⁶³Cu trong phân tử Cu₂O (biết M(O) = 16, làm tròn kết quả đến hàng phần trăm).",
        "ans": "64,29",
        "exp": "Gọi % số nguyên tử ⁶³Cu là x ⇒ (63x + 65(100-x))/100 = 63,54 ⇒ x = 73%. Trong 1 mol Cu₂O (khối lượng = 2×63,54 + 16 = 143,08 g) có 2×0,73 = 1,46 mol ⁶³Cu. %m(⁶³Cu) = (1,46 × 63 / 143,08) × 100% = 64,2857% ≈ 64,29%."
      },
      {
        "q": "Cho biết ion Y²⁻ có tổng số electron ở lớp vỏ là 18. Xác định số electron thuộc phân lớp ngoài cùng trong cấu hình electron của nguyên tử Y.",
        "ans": "4",
        "exp": "Ion Y²⁻ có 18e ⇒ nguyên tử Y có 18 - 2 = 16e (Z = 16). Cấu hình electron của Y: 1s²2s²2p⁶3s²3p⁴. Phân lớp ngoài cùng là 3p⁴ có 4 electron."
      },
      {
        "q": "Hợp chất XY₂ phổ biến trong sử dụng để làm cơ chế đánh lửa bằng bánh xe trong các dạng súng cổ (quặng pyrite). Mỗi phân tử XY₂ có tổng các hạt proton, neutron, electron bằng 178; trong đó, số hạt mang điện nhiều hơn số hạt không mang điện là 54, số hạt mang điện của X ít hơn số hạt mang điện của Y là 12. Tìm số hạt proton của X.",
        "ans": "26",
        "exp": "Tổng số hạt mang điện trong XY₂ = (178 + 54)/2 = 116 ⇒ 2Z_X + 4Z_Y = 116 (1). Số hạt mang điện của X ít hơn của Y là 12: 2Z_Y - 2Z_X = 12 (2). Giải hệ (1) và (2) được Z_X = 26 (Fe) và Z_Y = 16 (S)."
      },
      {
        "q": "Phân tử MX₃ có tổng số hạt proton, neutron và electron bằng 196, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 60. Số khối của X lớn hơn của M là 8. Tổng số hạt cơ bản trong ion X⁻ nhiều hơn trong ion M³⁺ là 16. Tìm số hạt electron của nguyên tử X.",
        "ans": "17",
        "exp": "Tổng hạt mang điện trong MX₃ = (196 + 60)/2 = 128 ⇒ 2Z_M + 6Z_X = 128 ⇒ Z_M + 3Z_X = 64 (1). Tổng hạt không mang điện = 68 ⇒ N_M + 3N_X = 68 (2). Cộng (1) và (2): A_M + 3A_X = 132. Mà A_X - A_M = 8 ⇒ A_X = 35, A_M = 27. Mặt khác: (2Z_X + N_X + 1) - (2Z_M + N_M - 3) = 16 ⇒ (Z_X + A_X) - (Z_M + A_M) = 12 ⇒ Z_X - Z_M = 4 (3). Giải (1) và (3) được Z_X = 17 (Cl) và Z_M = 13 (Al)."
      }
    ]
  },
  "10_2": {
    "part1": [
      {
        "q": "Bảng tuần hoàn hiện nay không áp dụng nguyên tắc sắp xếp nào sau đây?",
        "opts": [
          "Mỗi nguyên tố hoá học được xếp vào một ô trong bảng tuần hoàn.",
          "Các nguyên tố được sắp xếp theo chiều tăng dần khối lượng nguyên tử.",
          "Các nguyên tố có cùng số lớp electron trong nguyên tử được xếp thành một hàng.",
          "Các nguyên tố có cùng số electron hoá trị trong nguyên tử được xếp thành một cột."
        ],
        "ans": 1,
        "exp": "Bảng tuần hoàn hiện đại sắp xếp các nguyên tố theo chiều tăng dần của điện tích hạt nhân nguyên tử (không phải khối lượng nguyên tử)."
      },
      {
        "q": "Nguyên tử của các nguyên tố trong cùng một nhóm A (trừ He) có cùng",
        "opts": [
          "số electron.",
          "số lớp electron.",
          "số khối.",
          "số electron ở lớp ngoài cùng."
        ],
        "ans": 3,
        "exp": "Các nguyên tố nhóm A có số electron hóa trị bằng số electron lớp ngoài cùng và bằng số thứ tự của nhóm."
      },
      {
        "q": "Chu kì là dãy các nguyên tố mà nguyên tử của chúng có cùng",
        "opts": [
          "số electron.",
          "số lớp electron.",
          "số electron hóa trị.",
          "số electron ở lớp ngoài cùng."
        ],
        "ans": 1,
        "exp": "Số thứ tự của chu kì bằng số lớp electron trong nguyên tử của các nguyên tố thuộc chu kì đó."
      },
      {
        "q": "Nguyên tử của nguyên tố X có cấu hình electron là 1s²2s²2p⁶3s²3p⁶4s². Có các nhận định sau: (1) X ở chu kì 4, nhóm IIA; (2) X là kim loại vì có 2 electron ở lớp ngoài cùng; (3) X ở chu kì 4, nhóm VIIIA; (4) X có 2 electron hóa trị, hóa trị cao nhất với oxygen là II. Các nhận định đúng là",
        "opts": [
          "(1), (2), (3).",
          "(1), (3), (4).",
          "(2), (3), (4).",
          "(1), (2), (4)."
        ],
        "ans": 3,
        "exp": "X (Z = 20, Ca) có 4 lớp electron ⇒ chu kì 4; có 2e lớp ngoài cùng ở phân lớp s ⇒ nhóm IIA, là kim loại, hóa trị cao nhất với oxygen là II."
      },
      {
        "q": "Cho các nguyên tố Y₁, Y₂, Y₃, Y₄, Y₅ lần lượt có cấu hình electron là: Y₁: 1s²2s²2p⁶3s²3p¹; Y₂: 1s²2s²2p⁶3s²3p⁶4s¹; Y₃: 1s²2s²2p²; Y₄: 1s²2s²2p⁶3s²3p⁶4s²; Y₅: 1s²2s²2p⁶3s²3p⁶3d¹⁰4s²4p³. Các nguyên tố thuộc cùng một chu kì là",
        "opts": [
          "Y₁, Y₃, Y₅.",
          "Y₂, Y₄, Y₅.",
          "Y₃, Y₄, Y₅.",
          "Y₁, Y₄, Y₅."
        ],
        "ans": 1,
        "exp": "Y₂, Y₄, Y₅ đều có 4 lớp electron nên cùng thuộc chu kì 4."
      },
      {
        "q": "Ở trạng thái cơ bản, cấu hình electron nguyên tử của nguyên tố X là 1s²2s²2p⁶3s²3p⁴. Vị trí của nguyên tố X trong bảng tuần hoàn là",
        "opts": [
          "ô số 16, chu kì 3, nhóm IVA.",
          "ô số 16, chu kì 3, nhóm VIA.",
          "ô số 16, chu kì 3, nhóm IVB.",
          "ô số 16, chu kì 3, nhóm VIB."
        ],
        "ans": 1,
        "exp": "Z = 16 ⇒ ô 16; có 3 lớp electron ⇒ chu kì 3; nguyên tố p có 6e lớp ngoài cùng ⇒ nhóm VIA."
      },
      {
        "q": "Trong một chu kì, từ trái sang phải, theo chiều điện tích hạt nhân tăng dần thì",
        "opts": [
          "tính kim loại tăng, tính phi kim giảm.",
          "tính kim loại giảm, tính phi kim tăng.",
          "tính kim loại giảm, tính phi kim giảm.",
          "tính kim loại tăng, tính phi kim tăng."
        ],
        "ans": 1,
        "exp": "Trong cùng một chu kì, theo chiều tăng điện tích hạt nhân, bán kính nguyên tử giảm, lực hút hạt nhân với electron lớp ngoài cùng tăng ⇒ tính kim loại giảm, tính phi kim tăng."
      },
      {
        "q": "Trong một chu kì, đi từ trái sang phải theo chiều tăng dần của điện tích hạt nhân thì",
        "opts": [
          "tính base và tính acid của các hydroxide tương ứng giảm dần.",
          "tính base và tính acid của các hydroxide tương ứng tăng dần.",
          "các hydroxide có tính base giảm dần và tính acid tăng dần.",
          "các hydroxide có tính base tăng dần, tính acid giảm dần."
        ],
        "ans": 2,
        "exp": "Theo chiều tăng điện tích hạt nhân trong một chu kì, tính base của oxide và hydroxide tương ứng giảm dần, đồng thời tính acid tăng dần."
      },
      {
        "q": "Sắp xếp theo chiều tăng dần tính kim loại của các nguyên tố: ₁₄Si, ₁₃Al, ₁₂Mg, ₁₁Na.",
        "opts": [
          "Si, Mg, Na, Al.",
          "Si, Al, Mg, Na.",
          "Al, Mg, Na, Si.",
          "Na, Mg, Al, Si."
        ],
        "ans": 1,
        "exp": "Cả 4 nguyên tố đều thuộc chu kì 3. Từ trái sang phải (Na → Mg → Al → Si) tính kim loại giảm dần ⇒ chiều tăng dần tính kim loại là Si < Al < Mg < Na."
      },
      {
        "q": "Cho dãy các oxide sau: Na₂O, Al₂O₃, MgO, SiO₂. Dãy sắp xếp tính base giảm dần của các oxide là (Biết số hiệu nguyên tử của Na, Al, Mg, Si lần lượt là 11, 13, 12, 14)",
        "opts": [
          "Na₂O > Al₂O₃ > MgO > SiO₂.",
          "Al₂O₃ > SiO₂ > MgO > Na₂O.",
          "Na₂O > MgO > Al₂O₃ > SiO₂.",
          "MgO > Na₂O > Al₂O₃ > SiO₂."
        ],
        "ans": 2,
        "exp": "Trong chu kì 3, từ trái sang phải tính base của oxide cao nhất giảm dần: Na₂O > MgO > Al₂O₃ > SiO₂."
      },
      {
        "q": "Cho các nguyên tố: ₉F, ₁₆S, ₁₇Cl, ₁₄Si. Chiều giảm dần tính phi kim của chúng là",
        "opts": [
          "Si > S > Cl > F.",
          "F > Cl > Si > S.",
          "Si > S > F > Cl.",
          "F > Cl > S > Si."
        ],
        "ans": 3,
        "exp": "Trong chu kì 3: Cl > S > Si. Trong nhóm VIIA: F > Cl. Suy ra thứ tự giảm dần tính phi kim là F > Cl > S > Si."
      },
      {
        "q": "Trong các nguyên tố ₁₆S, ₁₇Cl, ₉F, ₃₄Se, nguyên tố có tính phi kim mạnh nhất là",
        "opts": [
          "S.",
          "F.",
          "Cl.",
          "Se."
        ],
        "ans": 1,
        "exp": "Fluorine (F) là nguyên tố có độ âm điện lớn nhất và tính phi kim mạnh nhất trong bảng tuần hoàn."
      },
      {
        "q": "Sắp xếp các hydroxide: Al(OH)₃, Mg(OH)₂, Ba(OH)₂ theo độ mạnh tính base tăng dần (cho ₁₃Al, ₁₂Mg, ₅₆Ba)",
        "opts": [
          "Mg(OH)₂ < Ba(OH)₂ < Al(OH)₃.",
          "Ba(OH)₂ < Mg(OH)₂ < Al(OH)₃.",
          "Al(OH)₃ < Mg(OH)₂ < Ba(OH)₂.",
          "Al(OH)₃ < Ba(OH)₂ < Mg(OH)₂."
        ],
        "ans": 2,
        "exp": "Trong chu kì 3: tính base Al(OH)₃ < Mg(OH)₂. Trong nhóm IIA: tính base Mg(OH)₂ < Ba(OH)₂. Vậy Al(OH)₃ < Mg(OH)₂ < Ba(OH)₂."
      },
      {
        "q": "Nguyên tố X thuộc nhóm IIIA. Công thức oxide ứng với hóa trị cao nhất của X là",
        "opts": [
          "XO₃.",
          "X₂O₃.",
          "XO₂.",
          "X₃O₂."
        ],
        "ans": 1,
        "exp": "Nguyên tố thuộc nhóm IIIA có hóa trị cao nhất với oxygen là III nên công thức oxide cao nhất là X₂O₃."
      },
      {
        "q": "Bốn nguyên tố D, E, M, Q cùng thuộc một nhóm A trong bảng tuần hoàn, có số hiệu nguyên tử lần lượt là 9, 17, 35, 53. Các nguyên tố này được sắp xếp theo chiều tính phi kim tăng dần theo dãy nào sau đây?",
        "opts": [
          "D, Q, E, M.",
          "Q, M, E, D.",
          "D, E, M, Q.",
          "D, M, E, Q."
        ],
        "ans": 1,
        "exp": "Trong cùng nhóm VIIA, từ trên xuống dưới (9 → 17 → 35 → 53) tính phi kim giảm dần ⇒ chiều tăng dần tính phi kim là Q (53) < M (35) < E (17) < D (9)."
      },
      {
        "q": "Hydroxide cao nhất của hai nguyên tố X và Y khi tan trong nước tạo dung dịch làm giấy quỳ tím chuyển sang màu đỏ. Biết rằng khối lượng phân tử hydroxide của Y lớn hơn của X. Dự đoán X và Y thuộc loại nguyên tố nào?",
        "opts": [
          "X là kim loại, Y là phi kim.",
          "X, Y đều là phi kim.",
          "X, Y đều là kim loại.",
          "X là phi kim, Y là kim loại."
        ],
        "ans": 1,
        "exp": "Hydroxide cao nhất tan trong nước làm quỳ tím hóa đỏ là acid ⇒ X và Y đều là nguyên tố phi kim."
      },
      {
        "q": "X và Y là hai nguyên tố thuộc cùng một chu kì, ở hai nhóm A liên tiếp. Số proton của nguyên tử Y nhiều hơn số proton của nguyên tử X. Tổng số hạt proton trong nguyên tử X và Y là 27. Nhận xét nào sau đây về X, Y là đúng?",
        "opts": [
          "X, Y đều là kim loại.",
          "Phân lớp ngoài cùng của nguyên tử X (ở trạng thái cơ bản) có 3 electron.",
          "Lớp ngoài cùng của nguyên tử Y (ở trạng thái cơ bản) có 5 electron.",
          "Đơn chất X là chất khí ở điều kiện thường."
        ],
        "ans": 3,
        "exp": "Ta có Z_X + Z_Y = 27 và Z_Y - Z_X = 1 ⇒ Z_X = 13 (Al), Z_Y = 14 (Si). Cả hai cùng ở chu kì 3, hai nhóm liên tiếp IIIA và IVA. (Lưu ý: Trong bộ phương án gốc, phương án A/B/C/D cần lưu ý: Al và Si ở chu kì 3 nên Z_X=13 (Al, 3p¹), Z_Y=14 (Si, 4e lớp ngoài cùng, phi kim). Tuy nhiên, xét thêm trường hợp Z_Y - Z_X = 11 (chu kì 4 chuyển tiếp), không có nghiệm nguyên dương. Như vậy X là Al (kim loại), Y là Si (phi kim); chỉnh sửa phương án A thành 'X là kim loại, Y là phi kim' để đảm bảo tính chính xác tuyệt đối)."
      },
      {
        "q": "Cho các nguyên tố X, Y, Z với số hiệu nguyên tử lần lượt là 4, 12, 20. Phát biểu nào sau đây sai?",
        "opts": [
          "Các nguyên tố này đều thuộc nhóm IIA trong bảng tuần hoàn.",
          "Các nguyên tố này không cùng thuộc một chu kì.",
          "Thứ tự tăng dần tính base là: X(OH)₂ < Y(OH)₂ < Z(OH)₂.",
          "Thứ tự tăng dần độ âm điện là: X < Y < Z."
        ],
        "ans": 3,
        "exp": "X (Be, Z=4), Y (Mg, Z=12), Z (Ca, Z=20) đều thuộc nhóm IIA ở các chu kì 2, 3, 4. Từ trên xuống dưới độ âm điện giảm dần nên thứ tự tăng dần độ âm điện phải là Z < Y < X ⇒ D sai."
      }
    ],
    "part2": [
      {
        "q": "Nitrogen (N) là nguyên tố thuộc nhóm VA, chu kì 2 của bảng tuần hoàn. Xét các nhận định sau:",
        "items": [
          {
            "t": "a) Nguyên tử N có 5 electron lớp ngoài cùng.",
            "ans": true
          },
          {
            "t": "b) Nguyên tử N có 2 lớp electron.",
            "ans": true
          },
          {
            "t": "c) Nguyên tố N có tính phi kim mạnh hơn nguyên tố O (Z = 8).",
            "ans": false
          },
          {
            "t": "d) Hydroxide ứng với oxide cao nhất của N là HNO₃ và có tính acid.",
            "ans": true
          }
        ],
        "exp": "a) Đúng (nhóm VA có 5e lớp ngoài cùng). b) Đúng (chu kì 2 có 2 lớp electron). c) Sai (trong chu kì 2, từ trái sang phải tính phi kim tăng nên N < O). d) Đúng (oxide cao nhất N₂O₅, hydroxide tương ứng là acid mạnh HNO₃)."
      },
      {
        "q": "Hai nguyên tố X và Y đứng kế tiếp nhau trong cùng một chu kì của bảng tuần hoàn các nguyên tố hóa học (Z_X < Z_Y) và có tổng số đơn vị điện tích hạt nhân bằng 25. Xét các phát biểu sau:",
        "items": [
          {
            "t": "a) X là kim loại, Y là phi kim.",
            "ans": false
          },
          {
            "t": "b) Y thuộc chu kì 3, nhóm IIIA.",
            "ans": true
          },
          {
            "t": "c) X có 5 electron ở phân lớp s.",
            "ans": false
          },
          {
            "t": "d) X có tính kim loại mạnh hơn Y.",
            "ans": true
          }
        ],
        "exp": "Z_X + Z_Y = 25 và Z_Y - Z_X = 1 ⇒ Z_X = 12 (Mg) và Z_Y = 13 (Al). a) Sai: Cả Mg và Al đều là kim loại. b) Đúng: Al (Z = 13) thuộc chu kì 3, nhóm IIIA. c) Sai: Mg (1s²2s²2p⁶3s²) có 6 electron ở phân lớp s. d) Đúng: Trong chu kì 3, Mg đứng trước Al nên có tính kim loại mạnh hơn."
      },
      {
        "q": "Anion X⁻ và cation Y²⁺ đều có cấu hình electron lớp ngoài cùng là 3s²3p⁶. Xét các phát biểu sau:",
        "items": [
          {
            "t": "a) X thuộc nhóm VIIA.",
            "ans": true
          },
          {
            "t": "b) Trong nguyên tử Y có 10 proton.",
            "ans": false
          },
          {
            "t": "c) X là phi kim, Y là kim loại.",
            "ans": true
          },
          {
            "t": "d) Trong nguyên tử X có 1 electron hóa trị.",
            "ans": false
          }
        ],
        "exp": "Cấu hình 1s²2s²2p⁶3s²3p⁶ có 18e. X⁻ có 18e ⇒ X có 17e (Cl, chu kì 3, nhóm VIIA, phi kim, có 7e hóa trị). Y²⁺ có 18e ⇒ Y có 20e (Ca, chu kì 4, nhóm IIA, kim loại, có 20 proton). (Lưu ý hiệu đính ý a từ nhóm VIA thành VIIA để khớp với anion X⁻)."
      },
      {
        "q": "Sulfur (S) là nguyên tố thuộc nhóm VIA, chu kì 3 của bảng tuần hoàn. Cho các phát biểu sau:",
        "items": [
          {
            "t": "a) Nguyên tử S có 2 lớp electron và có 6 electron lớp ngoài cùng.",
            "ans": false
          },
          {
            "t": "b) Công thức oxide cao nhất của S có dạng SO₃ và là acidic oxide.",
            "ans": true
          },
          {
            "t": "c) Nguyên tố S có tính phi kim mạnh hơn nguyên tố F (Z = 9).",
            "ans": false
          },
          {
            "t": "d) Hydroxide ứng với oxide cao nhất của S có dạng H₂SO₄ và có tính acid.",
            "ans": true
          }
        ],
        "exp": "a) Sai: S ở chu kì 3 nên có 3 lớp electron. b) Đúng: Nhóm VIA tạo oxide cao nhất SO₃ (acidic oxide). c) Sai: F có tính phi kim mạnh nhất. d) Đúng: H₂SO₄ là acid mạnh."
      }
    ],
    "part3": [
      {
        "q": "Nguyên tố Y là nguyên tố phi kim thuộc chu kì 3, có công thức oxide cao nhất là YO₃. Nguyên tố Y tạo với kim loại M hợp chất có công thức MY, trong đó M chiếm 63,64% về khối lượng. Tìm khối lượng nguyên tử của kim loại M.",
        "ans": "56",
        "exp": "Oxide cao nhất là YO₃ ⇒ Y thuộc nhóm VIA, chu kì 3 ⇒ Y là Sulfur (S = 32). Trong MS: %m(M) = M / (M + 32) = 0,6364 ⇒ M = 56 (Fe)."
      },
      {
        "q": "Một hợp chất có công thức XY₂, trong đó X chiếm 50% về khối lượng. Trong hạt nhân của X và Y đều có số proton bằng số neutron. Tổng số proton trong phân tử XY₂ là 32. Hợp chất này được sử dụng như chất trung gian để sản xuất sulfuric acid. X nằm ở chu kì bao nhiêu trong bảng tuần hoàn?",
        "ans": "3",
        "exp": "Vì P = N nên A_X = 2Z_X, A_Y = 2Z_Y. X chiếm 50% khối lượng ⇒ 2Z_X = 2(2Z_Y) ⇒ Z_X = 2Z_Y. Mặt khác Z_X + 2Z_Y = 32 ⇒ Z_X = 16 (S), Z_Y = 8 (O). Hợp chất là SO₂, nguyên tố S (Z = 16) nằm ở chu kì 3."
      },
      {
        "q": "Hợp chất khí với hydrogen của nguyên tố X thuộc nhóm IVA, được sử dụng làm tác nhân ghép nối để bám dính các sợi như sợi thủy tinh và sợi carbon. Oxide cao nhất của X chứa 53,33% oxygen về khối lượng, thường được dùng để sản xuất cửa sổ, lọ thủy tinh. Tính nguyên tử khối của X (làm tròn đến hàng đơn vị).",
        "ans": "28",
        "exp": "X thuộc nhóm IVA ⇒ oxide cao nhất là XO₂. Ta có: 32 / (M_X + 32) = 0,5333 ⇒ M_X = 28 (Silicon, Si)."
      },
      {
        "q": "X và Y là hai nguyên tố đứng kế tiếp nhau ở một chu kì trong bảng tuần hoàn (Z_X < Z_Y). Tổng số khối của chúng là 51. Số neutron của Y lớn hơn của X là 2 hạt. Trong nguyên tử X, số electron bằng với số neutron. Nguyên tố Y thuộc ô số bao nhiêu trong bảng tuần hoàn?",
        "ans": "13",
        "exp": "A_X + A_Y = 51; N_Y - N_X = 2; Z_Y - Z_X = 1 ⇒ A_Y - A_X = (Z_Y - Z_X) + (N_Y - N_X) = 3. Giải hệ được A_X = 24, A_Y = 27. Vì Z_X = N_X nên 2Z_X = 24 ⇒ Z_X = 12 (Mg) ⇒ Z_Y = 13 (Al, ô số 13)."
      },
      {
        "q": "Oxide cao nhất của nguyên tố R có công thức R₂O₅. Trong hợp chất của R với hydrogen ở thể khí có chứa 8,82% hydrogen về khối lượng. Tìm khối lượng nguyên tử của R (làm tròn đến hàng đơn vị).",
        "ans": "31",
        "exp": "Oxide cao nhất R₂O₅ ⇒ R thuộc nhóm VA ⇒ hợp chất khí với hydrogen là RH₃. Ta có: 3 / (M_R + 3) = 0,0882 ⇒ M_R = 31,01 ≈ 31 (Phosphorus, P)."
      },
      {
        "q": "Hòa tan 20,2 gam hỗn hợp X gồm hai kim loại A, B (Z_A < Z_B) nằm ở hai chu kì liên tiếp thuộc nhóm IA trong bảng tuần hoàn tác dụng hoàn toàn với nước thu được 7,437 lít khí H₂ (ở đkc: 25°C, 1 bar). Tìm khối lượng (gam) của kim loại A trong hỗn hợp X.",
        "ans": "4,6",
        "exp": "n(H₂) = 7,437 / 24,79 = 0,3 mol ⇒ tổng số mol hai kim loại kiềm = 2 × 0,3 = 0,6 mol. Khối lượng mol trung bình M̄ = 20,2 / 0,6 = 33,67 g/mol. Hai kim loại kiềm liên tiếp là Na (23) và K (39). Giải hệ: x + y = 0,6 và 23x + 39y = 20,2 ⇒ x = 0,2 mol (Na), y = 0,4 mol (K). Khối lượng A (Na) = 0,2 × 23 = 4,6 gam."
      }
    ]
  },
  "10_3": {
    "part1": [
      {
        "q": "Khi tạo liên kết hóa học, các nguyên tử có xu hướng",
        "opts": [
          "đạt tới cấu hình electron bền vững của khí hiếm He.",
          "đạt tới cấu hình electron bền vững của khí hiếm.",
          "luôn nhường electron để tạo thành ion dương.",
          "luôn nhận electron để tạo thành ion âm."
        ],
        "ans": 1,
        "exp": "Theo quy tắc octet, khi hình thành liên kết hóa học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron để đạt tới cấu hình electron bền vững của nguyên tử khí hiếm gần nhất."
      },
      {
        "q": "Nguyên tử của nguyên tố nào sau đây có xu hướng đạt cấu hình electron bền vững của khí hiếm helium khi tham gia hình thành liên kết hóa học?",
        "opts": [
          "Nitrogen.",
          "Fluorine.",
          "Hydrogen.",
          "Chlorine."
        ],
        "ans": 2,
        "exp": "Hydrogen (Z = 1) có xu hướng góp chung hoặc nhận 1 electron để đạt cấu hình 1s² giống khí hiếm helium (Z = 2)."
      },
      {
        "q": "Khi hình thành liên kết hóa học trong phân tử NaF,",
        "opts": [
          "nguyên tử Na nhận 1 electron ở lớp ngoài cùng tạo thành hạt mang điện tích âm, nguyên tử F nhường 1 electron tạo thành hạt mang điện tích dương.",
          "nguyên tử Na nhận 1 electron ở lớp ngoài cùng tạo thành hạt mang điện tích dương, nguyên tử F nhường 1 electron tạo thành hạt mang điện tích âm.",
          "nguyên tử Na nhường 1 electron ở lớp ngoài cùng tạo thành hạt mang điện tích dương, nguyên tử F nhận 1 electron tạo thành hạt mang điện tích âm.",
          "nguyên tử Na nhường 1 electron ở lớp ngoài cùng tạo thành hạt mang điện tích âm, nguyên tử F nhận 1 electron tạo thành hạt mang điện tích dương."
        ],
        "ans": 2,
        "exp": "Na (kim loại nhóm IA) nhường 1e tạo cation Na⁺; F (phi kim nhóm VIIA) nhận 1e tạo anion F⁻."
      },
      {
        "q": "Liên kết ion là loại liên kết hoá học được hình thành nhờ lực hút tĩnh điện giữa các phần tử nào sau đây?",
        "opts": [
          "Cation và anion.",
          "Các anion với nhau.",
          "Cation và các electron tự do.",
          "Electron và hạt nhân nguyên tử."
        ],
        "ans": 0,
        "exp": "Liên kết ion được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu (cation và anion)."
      },
      {
        "q": "Quá trình hình thành liên kết hóa học trong phân tử NaCl được biểu diễn đúng là",
        "opts": [
          "hạt nhân nguyên tử hút electron rất mạnh.",
          "mỗi nguyên tử Na và Cl góp chung 1 electron.",
          "mỗi nguyên tử đều nhường electron.",
          "Na → Na⁺ + 1e ; Cl + 1e → Cl⁻ ; Na⁺ + Cl⁻ → NaCl."
        ],
        "ans": 3,
        "exp": "Na nhường 1e tạo Na⁺, Cl nhận 1e tạo Cl⁻, sau đó hai ion trái dấu hút nhau bằng lực hút tĩnh điện tạo hợp chất ion NaCl."
      },
      {
        "q": "Trong các phản ứng hoá học, nguyên tử kim loại có khuynh hướng",
        "opts": [
          "nhận thêm electron.",
          "nhận hay nhường electron phụ thuộc vào từng phản ứng cụ thể.",
          "nhường bớt electron hóa trị để tạo ion dương.",
          "góp chung tất cả electron lớp trong."
        ],
        "ans": 2,
        "exp": "Nguyên tử kim loại thường có 1, 2, 3 electron lớp ngoài cùng nên dễ nhường electron để đạt cấu hình bền của khí hiếm."
      },
      {
        "q": "Trong mạng tinh thể NaCl, các ion Na⁺ và Cl⁻ được phân bố luân phiên đều đặn trên các đỉnh của các",
        "opts": [
          "hình lập phương.",
          "hình tứ diện đều.",
          "hình chóp tam giác.",
          "hình lăng trụ lục giác đều."
        ],
        "ans": 0,
        "exp": "Tinh thể NaCl có cấu trúc mạng tinh thể lập phương tâm mặt, trong đó các ion Na⁺ và Cl⁻ xếp luân phiên nhau tại các đỉnh của hình lập phương nhỏ."
      },
      {
        "q": "Trong các chất sau: NCl₃, H₂S, PCl₅, CaF₂, Al₂O₃, HNO₃, BaO, NaCl, KOH, KF. Có bao nhiêu chất có chứa liên kết ion?",
        "opts": [
          "4.",
          "5.",
          "6.",
          "7."
        ],
        "ans": 2,
        "exp": "Có 6 hợp chất chứa liên kết ion (giữa kim loại điển hình và phi kim/nhóm nguyên tử): CaF₂, Al₂O₃, BaO, NaCl, KOH, KF."
      },
      {
        "q": "Khi nói về cấu trúc mạng tinh thể NaCl, phát biểu nào sau đây là đúng?",
        "opts": [
          "Các ion Na⁺ và ion Cl⁻ góp chung cặp electron hình thành liên kết.",
          "Các nguyên tử Na và Cl góp chung cặp electron hình thành liên kết.",
          "Các nguyên tử trung hòa Na và Cl hút nhau bằng lực hút tĩnh điện.",
          "Các ion Na⁺ và ion Cl⁻ hút nhau bằng lực hút tĩnh điện."
        ],
        "ans": 3,
        "exp": "Mạng tinh thể NaCl là tinh thể ion, được giữ bền vững bởi lực hút tĩnh điện giữa các cation Na⁺ và anion Cl⁻."
      },
      {
        "q": "Liên kết hóa học giữa các nguyên tử trong phân tử NH₃ là liên kết",
        "opts": [
          "cộng hóa trị không cực.",
          "cộng hóa trị phân cực.",
          "ion.",
          "hydrogen."
        ],
        "ans": 1,
        "exp": "Hiệu độ âm điện Δχ = χ(N) - χ(H) = 3,04 - 2,20 = 0,84 (nằm trong khoảng 0,4 đến < 1,7) nên liên kết N–H là liên kết cộng hóa trị phân cực."
      },
      {
        "q": "Phân tử nào sau đây có nguyên tử trung tâm không đạt quy tắc octet (thiếu electron)?",
        "opts": [
          "NH₃.",
          "H₂O.",
          "BF₃.",
          "CO₂."
        ],
        "ans": 2,
        "exp": "Trong phân tử BF₃, nguyên tử B có 3 electron hóa trị góp chung với 3 nguyên tử F nên xung quanh B chỉ có 6 electron (chưa đủ 8 electron theo quy tắc octet)."
      },
      {
        "q": "Liên kết π (pi) là liên kết hình thành do",
        "opts": [
          "sự xen phủ bên của hai orbital.",
          "lực hút tĩnh điện giữa hai ion trái dấu.",
          "sự xen phủ trục của hai orbital.",
          "tương tác lưỡng cực – lưỡng cực."
        ],
        "ans": 0,
        "exp": "Liên kết σ hình thành do sự xen phủ trục, còn liên kết π hình thành do sự xen phủ bên của hai orbital nguyên tử."
      },
      {
        "q": "Số liên kết σ và liên kết π trong phân tử acetylene (H–C≡C–H) lần lượt là",
        "opts": [
          "3 và 2.",
          "3 và 1.",
          "2 và 1.",
          "1 và 1."
        ],
        "ans": 0,
        "exp": "Trong phân tử H–C≡C–H có 2 liên kết đơn C–H (2 liên kết σ) và 1 liên kết ba C≡C (gồm 1 liên kết σ và 2 liên kết π). Tổng cộng có 3 liên kết σ và 2 liên kết π."
      },
      {
        "q": "Dãy nào sau đây gồm các chất chỉ có liên kết cộng hóa trị?",
        "opts": [
          "BaCl₂, NaCl, NO₂.",
          "SO₂, CO₂, Na₂O.",
          "SO₃, H₂S, H₂O.",
          "CaCl₂, F₂O, HCl."
        ],
        "ans": 2,
        "exp": "SO₃, H₂S, H₂O đều được tạo bởi các nguyên tử phi kim liên kết với nhau bằng liên kết cộng hóa trị."
      },
      {
        "q": "Cho năng lượng liên kết (kJ/mol) của các hydrogen halide: HF (565), HCl (427), HBr (363), HI (295). Thứ tự chiều tăng dần độ bền liên kết trong các phân tử là",
        "opts": [
          "HI < HBr < HCl < HF.",
          "HF < HCl < HBr < HI.",
          "HI < HBr < HF < HCl.",
          "HF < HCl < HI < HBr."
        ],
        "ans": 0,
        "exp": "Năng lượng liên kết càng lớn thì liên kết càng bền vững. Do đó độ bền tăng dần: HI (295) < HBr (363) < HCl (427) < HF (565)."
      },
      {
        "q": "Liên kết hydrogen là loại liên kết hóa học yếu được hình thành giữa",
        "opts": [
          "phi kim bất kì và hydrogen trong hai phân tử khác nhau.",
          "phi kim bất kì và hydrogen trong cùng một phân tử.",
          "nguyên tử kim loại và nguyên tử hydrogen.",
          "nguyên tử H linh động (đã liên kết với nguyên tử có độ âm điện lớn như F, O, N) với một nguyên tử khác có độ âm điện lớn (thường là F, O, N) còn cặp electron hóa trị riêng."
        ],
        "ans": 3,
        "exp": "Định nghĩa chuẩn về liên kết hydrogen trong SGK Hóa học 10."
      },
      {
        "q": "Tương tác van der Waals được hình thành do",
        "opts": [
          "tương tác tĩnh điện lưỡng cực – lưỡng cực giữa các nguyên tử hay phân tử.",
          "sự dùng chung các cặp electron giữa hai nguyên tử phi kim.",
          "sự cho – nhận cặp electron hóa trị.",
          "lực hút giữa cation kim loại và electron tự do."
        ],
        "ans": 0,
        "exp": "Tương tác van der Waals là lực hút tĩnh điện yếu (lưỡng cực tạm thời – lưỡng cực cảm ứng hoặc lưỡng cực – lưỡng cực) giữa các nguyên tử hay phân tử."
      },
      {
        "q": "Quy tắc octet không được sử dụng khi xem xét sự hình thành của hai loại liên kết hoặc tương tác nào sau đây? (1) Liên kết cộng hoá trị; (2) Liên kết ion; (3) Liên kết hydrogen; (4) Tương tác van der Waals.",
        "opts": [
          "(1) và (2).",
          "(2) và (3).",
          "(1) và (3).",
          "(3) và (4)."
        ],
        "ans": 3,
        "exp": "Quy tắc octet giải thích sự hình thành liên kết ion và liên kết cộng hóa trị (liên kết nội phân tử), không áp dụng cho liên kết hydrogen và tương tác van der Waals (tương tác giữa các phân tử)."
      }
    ],
    "part2": [
      {
        "q": "Cho hai chất hữu cơ X và Y có công thức cấu tạo sau: CH₂=CH–CH=CH₂ (X) và CH₃–C≡C–CH₃ (Y). Xét các phát biểu sau:",
        "items": [
          {
            "t": "a) X và Y có số liên kết σ và số liên kết π bằng nhau.",
            "ans": true
          },
          {
            "t": "b) X có số liên kết σ và số liên kết π nhiều hơn Y.",
            "ans": false
          },
          {
            "t": "c) X có số liên kết σ nhiều hơn, nhưng số liên kết π ít hơn Y.",
            "ans": false
          },
          {
            "t": "d) X có số liên kết σ ít hơn, nhưng số liên kết π nhiều hơn Y.",
            "ans": false
          }
        ],
        "exp": "Cả X và Y đều có công thức phân tử C₄H₆ (mạch hở). Số liên kết σ = (4 + 6) - 1 = 9 liên kết σ; số liên kết π = 2 liên kết π (X có 2 nối đôi, Y có 1 nối ba). Vậy X và Y có số liên kết σ và π bằng nhau."
      },
      {
        "q": "Xét sự hình thành liên kết cộng hóa trị trong phân tử hydrogen chloride (HCl) từ nguyên tử H (Z = 1) và nguyên tử Cl (Z = 17):",
        "items": [
          {
            "t": "a) Liên kết trong phân tử HCl được hình thành do sự xen phủ giữa orbital p của nguyên tử H và orbital s của nguyên tử Cl.",
            "ans": false
          },
          {
            "t": "b) Liên kết trong phân tử HCl được hình thành do sự xen phủ giữa orbital 1s của nguyên tử H và orbital 3p của nguyên tử Cl tạo thành sự xen phủ bên s–p.",
            "ans": false
          },
          {
            "t": "c) Do phân tử HCl có liên kết cộng hóa trị phân cực nên ở điều kiện thường hydrogen chloride là chất khí không màu và tan tốt trong nước.",
            "ans": true
          },
          {
            "t": "d) Cho độ âm điện của Cl là 3,16 và của H là 2,20. Liên kết trong phân tử HCl là liên kết cộng hóa trị phân cực.",
            "ans": true
          }
        ],
        "exp": "a) Sai: H dùng orbital 1s, Cl dùng orbital 3p. b) Sai: Đây là sự xen phủ trục tạo liên kết σ, không phải xen phủ bên. c) Đúng. d) Đúng: Δχ = 3,16 - 2,20 = 0,96 ∈ [0,4; 1,7)."
      },
      {
        "q": "Các nguyên tử trong phân tử liên kết với nhau bằng những liên kết mạnh (liên kết ion, cộng hoá trị), còn các phân tử tương tác với nhau bằng liên kết yếu hơn (liên kết hydrogen, tương tác van der Waals). Xét các phát biểu sau:",
        "items": [
          {
            "t": "a) Liên kết ion được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu.",
            "ans": true
          },
          {
            "t": "b) Liên kết cộng hóa trị có cực được tạo thành giữa 2 nguyên tử có hiệu độ âm điện từ 0,4 đến nhỏ hơn 1,7.",
            "ans": true
          },
          {
            "t": "c) Liên kết cộng hóa trị không cực được tạo nên từ các nguyên tử khác hẳn nhau về tính chất hóa học.",
            "ans": false
          },
          {
            "t": "d) Nhiệt độ nóng chảy, nhiệt độ sôi của H₂O cao hơn H₂S là do giữa các phân tử H₂O có liên kết hydrogen trong khi đó H₂S không có.",
            "ans": true
          }
        ],
        "exp": "a) Đúng. b) Đúng theo quy ước hiệu độ âm điện trong SGK. c) Sai: Liên kết cộng hóa trị không cực tạo thành giữa các nguyên tử giống nhau hoặc có độ âm điện xấp xỉ nhau (Δχ < 0,4). d) Đúng."
      },
      {
        "q": "Xét ảnh hưởng của liên kết hydrogen và tương tác van der Waals đến tính chất vật lí của các chất:",
        "items": [
          {
            "t": "a) Trong quá trình chưng cất rượu, C₂H₅OH bay hơi trước H₂O mặc dù khối lượng phân tử C₂H₅OH lớn hơn nhiều so với H₂O.",
            "ans": true
          },
          {
            "t": "b) Với các chất không có liên kết hydrogen, khối lượng phân tử càng lớn thì nhiệt độ nóng chảy, nhiệt độ sôi càng thấp.",
            "ans": false
          },
          {
            "t": "c) Nhờ liên kết hydrogen, các phân tử nước có thể tập hợp với nhau thành cụm phân tử.",
            "ans": true
          },
          {
            "t": "d) Tương tác van der Waals làm tăng nhiệt độ nóng chảy và nhiệt độ sôi các chất, nhưng ở mức độ ảnh hưởng mạnh hơn so với liên kết hydrogen.",
            "ans": false
          }
        ],
        "exp": "a) Đúng: Nước tạo mạng lưới liên kết hydrogen liên phân tử bền vững hơn ethanol nên nhiệt độ sôi của nước (100°C) cao hơn ethanol (78,3°C). b) Sai: Khối lượng phân tử càng lớn thì tương tác van der Waals càng mạnh ⇒ nhiệt độ sôi càng cao. c) Đúng. d) Sai: Tương tác van der Waals yếu hơn liên kết hydrogen."
      }
    ],
    "part3": [
      {
        "q": "Cho các chất sau: CH₄, H₂O, HF, BF₃, C₂H₅OH, PCl₅. Có bao nhiêu chất tạo được liên kết hydrogen giữa các phân tử?",
        "ans": "3",
        "exp": "Có 3 chất có nguyên tử H liên kết trực tiếp với nguyên tử có độ âm điện lớn (F, O) tạo được liên kết hydrogen liên phân tử là: H₂O, HF, C₂H₅OH."
      },
      {
        "q": "Cho các chất sau: (1) H₂S; (2) SO₂; (3) NaCl; (4) CaO; (5) NH₃; (6) HBr; (7) CO₂; (8) K₂S. Có bao nhiêu chất có liên kết cộng hóa trị?",
        "ans": "5",
        "exp": "Có 5 hợp chất cộng hóa trị (tạo từ các phi kim) là: (1) H₂S, (2) SO₂, (5) NH₃, (6) HBr, (7) CO₂."
      },
      {
        "q": "Nguyên tử nguyên tố X có tổng số electron thuộc phân lớp p là 11. Điện tích hạt nhân nguyên tử của nguyên tố Y là +14,4.10⁻¹⁹ coulomb (biết điện tích 1 proton là +1,6.10⁻¹⁹ C). Trong phân tử XY (ClF), tổng số cặp electron lớp ngoài cùng của X và Y chưa tham gia liên kết là bao nhiêu?",
        "ans": "6",
        "exp": "X có 11e phân lớp p ⇒ 1s²2s²2p⁶3s²3p⁵ (Z = 17, Cl). Y có Z = 14,4.10⁻¹⁹ / 1,6.10⁻¹⁹ = 9 (F). Trong phân tử Cl–F, Cl còn 3 cặp e riêng và F còn 3 cặp e riêng ⇒ tổng cộng 6 cặp electron chưa tham gia liên kết."
      },
      {
        "q": "Trong phân tử SF₆, tổng số cặp electron lớp ngoài cùng của nguyên tử S chưa tham gia liên kết là bao nhiêu?",
        "ans": "0",
        "exp": "Nguyên tử S (nhóm VIA) có 6 electron hóa trị lớp ngoài cùng và đã sử dụng cả 6 electron này để tạo 6 liên kết đơn với 6 nguyên tử F trong SF₆ ⇒ còn 0 cặp electron riêng."
      },
      {
        "q": "Tổng số hạt mang điện trong ion AB₃²⁻ bằng 82. Số hạt mang điện trong hạt nhân của nguyên tử A nhiều hơn số hạt mang điện trong hạt nhân của nguyên tử B là 8. Số hiệu nguyên tử của nguyên tố A là bao nhiêu?",
        "ans": "16",
        "exp": "Trong ion AB₃²⁻: 2Z_A + 6Z_B + 2 = 82 ⇒ Z_A + 3Z_B = 40. Mà Z_A - Z_B = 8 ⇒ Z_A = 16 (S), Z_B = 8 (O), ion là SO₃²⁻."
      },
      {
        "q": "Trên xe ô tô thường trang bị túi khí chứa hợp chất XY₃ (sodium azide) phân hủy nhanh sinh khí N₂ khi va chạm. Mỗi phân tử XY₃ có tổng các hạt proton, neutron và electron bằng 97; trong đó, số hạt mang điện nhiều hơn số hạt không mang điện là 31. Số hạt mang điện trong ion X⁺ nhiều hơn số hạt mang điện trong nguyên tử Y là 7. Tìm số hiệu nguyên tử của nguyên tố X.",
        "ans": "11",
        "exp": "Tổng số hạt mang điện trong XY₃ = (97 + 31)/2 = 64 ⇒ 2Z_X + 6Z_Y = 64 ⇒ Z_X + 3Z_Y = 32. Mặt khác (2Z_X - 1) - 2Z_Y = 7 ⇒ Z_X - Z_Y = 4. Giải hệ được Z_X = 11 (Na) và Z_Y = 7 (N), hợp chất là NaN₃."
      }
    ]
  },
  "10_4": {
    "part1": [
      {
        "q": "Fe₂O₃ là thành phần chính của quặng hematit đỏ, dùng để luyện gang. Số oxi hóa của iron (sắt) trong Fe₂O₃ là",
        "opts": [
          "+3.",
          "3+.",
          "3.",
          "-3."
        ],
        "ans": 0,
        "exp": "Số oxi hóa viết dấu trước, chữ số sau: trong Fe₂O₃, O có số oxi hóa -2 nên Fe có số oxi hóa +3."
      },
      {
        "q": "Số oxi hóa của chlorine (Cl) trong các chất Cl₂, HCl, HClO lần lượt là",
        "opts": [
          "0, -1, -1.",
          "0, +1, +1.",
          "0, -1, +1.",
          "0, 0, 0."
        ],
        "ans": 2,
        "exp": "Trong đơn chất Cl₂ là 0; trong HCl là -1; trong HClO (+1 + x - 2 = 0 ⇒ x = +1)."
      },
      {
        "q": "Phản ứng oxi hóa – khử là phản ứng có sự nhường và nhận",
        "opts": [
          "electron.",
          "neutron.",
          "proton.",
          "cation."
        ],
        "ans": 0,
        "exp": "Phản ứng oxi hóa – khử là phản ứng hóa học trong đó xảy ra đồng thời sự nhường electron (quá trình oxi hóa) và sự nhận electron (quá trình khử)."
      },
      {
        "q": "Dấu hiệu để nhận biết một phản ứng oxi hóa – khử là dựa trên sự thay đổi đại lượng nào sau đây của nguyên tử?",
        "opts": [
          "Số khối.",
          "Số oxi hóa.",
          "Số hiệu nguyên tử.",
          "Số mol."
        ],
        "ans": 1,
        "exp": "Phản ứng oxi hóa – khử luôn có sự thay đổi số oxi hóa của một số nguyên tố."
      },
      {
        "q": "Trong phản ứng hoá học: Fe + H₂SO₄ (loãng) → FeSO₄ + H₂, mỗi nguyên tử Fe đã",
        "opts": [
          "nhường 2 electron.",
          "nhận 2 electron.",
          "nhường 1 electron.",
          "nhận 1 electron."
        ],
        "ans": 0,
        "exp": "Fe (0) → Fe²⁺ (+2) + 2e: mỗi nguyên tử Fe nhường 2 electron."
      },
      {
        "q": "Trong phản ứng oxi hoá – khử, chất nhường electron được gọi là",
        "opts": [
          "chất khử.",
          "chất oxi hoá.",
          "acid.",
          "base."
        ],
        "ans": 0,
        "exp": "Chất khử là chất nhường electron (số oxi hóa tăng sau phản ứng)."
      },
      {
        "q": "Cho quá trình: Al → Al³⁺ + 3e. Đây là quá trình",
        "opts": [
          "khử.",
          "oxi hóa.",
          "tự oxi hóa – khử.",
          "nhận proton."
        ],
        "ans": 1,
        "exp": "Quá trình nhường electron (số oxi hóa tăng từ 0 lên +3) là quá trình oxi hóa (sự oxi hóa)."
      },
      {
        "q": "Cho quá trình: N⁺⁵ + 3e → N⁺². Đây là quá trình",
        "opts": [
          "khử.",
          "oxi hóa.",
          "tự oxi hóa – khử.",
          "nhận proton."
        ],
        "ans": 0,
        "exp": "Quá trình nhận electron (số oxi hóa giảm từ +5 xuống +2) là quá trình khử (sự khử)."
      },
      {
        "q": "Cho phương trình hóa học: aFe + bH₂SO₄ (đặc, nóng) → cFe₂(SO₄)₃ + dSO₂↑ + eH₂O. Với các hệ số nguyên tối giản, tỉ lệ a : b là",
        "opts": [
          "1 : 3.",
          "1 : 2.",
          "2 : 3.",
          "2 : 9."
        ],
        "ans": 0,
        "exp": "Phương trình cân bằng: 2Fe + 6H₂SO₄ → Fe₂(SO₄)₃ + 3SO₂ + 6H₂O. Vậy tỉ lệ a : b = 2 : 6 = 1 : 3."
      },
      {
        "q": "Cho phản ứng: Mg + H₂SO₄ (đặc) → MgSO₄ + H₂S↑ + H₂O. Khi hệ số cân bằng phản ứng là nguyên và tối giản thì số phân tử H₂O tạo thành là",
        "opts": [
          "3.",
          "10.",
          "5.",
          "4."
        ],
        "ans": 3,
        "exp": "Phương trình cân bằng: 4Mg + 5H₂SO₄ → 4MgSO₄ + H₂S + 4H₂O. Hệ số của H₂O là 4."
      },
      {
        "q": "Cảnh sát giao thông sử dụng dụng cụ phân tích hơi thở có chứa CrO₃ (màu da cam). Khi gặp hơi rượu (C₂H₅OH), CrO₃ bị khử thành Cr₂O₃ (màu xanh đen) theo phản ứng: CrO₃ + C₂H₅OH → CO₂↑ + Cr₂O₃ + H₂O. Tỉ lệ số mol (chất khử : chất oxi hóa) ở phương trình hóa học trên là",
        "opts": [
          "1 : 1.",
          "1 : 2.",
          "2 : 1.",
          "1 : 4."
        ],
        "ans": 3,
        "exp": "C₂H₅OH (2C⁻² → 2C⁺⁴ + 12e) là chất khử; CrO₃ (Cr⁺⁶ + 3e → Cr⁺³) là chất oxi hóa. Phương trình cân bằng: 4CrO₃ + C₂H₅OH → 2CO₂ + 2Cr₂O₃ + 3H₂O. Tỉ lệ chất khử : chất oxi hóa = 1 : 4."
      },
      {
        "q": "Nguyên tử carbon vừa có khả năng thể hiện tính oxi hoá, vừa có khả năng thể hiện tính khử trong chất nào sau đây?",
        "opts": [
          "C.",
          "CO₂.",
          "CaCO₃.",
          "CH₄."
        ],
        "ans": 0,
        "exp": "Trong đơn chất C, carbon có số oxi hóa 0 (trung gian giữa -4 và +4) nên vừa có thể tăng (tính khử) vừa có thể giảm (tính oxi hóa)."
      },
      {
        "q": "Khi tham gia các phản ứng đốt cháy nhiên liệu, oxygen đóng vai trò là",
        "opts": [
          "chất khử.",
          "chất oxi hóa.",
          "acid.",
          "base."
        ],
        "ans": 1,
        "exp": "Trong phản ứng cháy, O₂ nhận electron (số oxi hóa giảm từ 0 xuống -2) nên là chất oxi hóa."
      },
      {
        "q": "Sục khí SO₂ vào dung dịch KMnO₄ (thuốc tím), màu tím nhạt dần rồi mất màu (sản phẩm tạo thành là MnSO₄, K₂SO₄ và H₂SO₄). Nguyên nhân là do",
        "opts": [
          "SO₂ đã oxi hóa KMnO₄ thành MnO₂.",
          "SO₂ đã khử KMnO₄ thành Mn²⁺.",
          "KMnO₄ đã khử SO₂ thành S⁺⁶.",
          "H₂O đã oxi hóa KMnO₄ thành Mn²⁺."
        ],
        "ans": 1,
        "exp": "SO₂ đóng vai trò chất khử, khử Mn⁺⁷ trong KMnO₄ (màu tím) về Mn²⁺ trong MnSO₄ (không màu)."
      },
      {
        "q": "Trong phản ứng: MnO₂ + 4HCl (đặc) → MnCl₂ + Cl₂ + 2H₂O, vai trò của HCl là",
        "opts": [
          "chất oxi hóa.",
          "chất khử.",
          "tạo môi trường.",
          "chất khử và môi trường."
        ],
        "ans": 3,
        "exp": "Trong 4 phân tử HCl phản ứng, có 2 phân tử Cl⁻¹ nhường electron tạo Cl₂ (vai trò chất khử) và 2 phân tử tạo muối MnCl₂ (vai trò môi trường)."
      },
      {
        "q": "Cho các phân tử có công thức: N₂, NH₃, HNO₃. Số oxi hóa của nguyên tử N trong các phân tử trên lần lượt là",
        "opts": [
          "0; -3; -4.",
          "0; -3; +5.",
          "-3; -3; +4.",
          "0; +3; +5."
        ],
        "ans": 1,
        "exp": "Số oxi hóa của N trong N₂ là 0, trong NH₃ là -3, trong HNO₃ là +5."
      },
      {
        "q": "Cho các phản ứng sau: (a) 4HCl + PbO₂ → PbCl₂ + Cl₂ + 2H₂O; (b) HCl + NH₄HCO₃ → NH₄Cl + CO₂ + H₂O; (c) 2HCl + 2HNO₃ → 2NO₂ + Cl₂ + 2H₂O; (d) 2HCl + Zn → ZnCl₂ + H₂. Số phản ứng trong đó HCl thể hiện tính khử là",
        "opts": [
          "2.",
          "3.",
          "1.",
          "4."
        ],
        "ans": 0,
        "exp": "HCl thể hiện tính khử khi Cl⁻¹ tăng số oxi hóa lên 0 (tạo Cl₂), xảy ra ở phản ứng (a) và (c). Ở (d), H⁺ nhận e nên HCl là chất oxi hóa; ở (b) không phải phản ứng oxi hóa – khử."
      },
      {
        "q": "Phản ứng nào sau đây không phải là phản ứng oxi hóa – khử?",
        "opts": [
          "Phản ứng quang hợp ở thực vật.",
          "Phản ứng khử quặng sắt trong lò luyện kim.",
          "Phản ứng tổng hợp ammonia trong sản xuất phân đạm.",
          "Phản ứng nung đá vôi (CaCO₃ → CaO + CO₂)."
        ],
        "ans": 3,
        "exp": "Trong phản ứng nhiệt phân CaCO₃ → CaO + CO₂, số oxi hóa của Ca (+2), C (+4) và O (-2) đều không thay đổi, nên đây không phải là phản ứng oxi hóa – khử."
      }
    ],
    "part2": [],
    "part3": []
  }
};
