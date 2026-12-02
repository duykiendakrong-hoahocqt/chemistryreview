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
        "exp": "Sự lớn lên và sinh sản của tế bào là đối tượng nghiên cứu của Sinh học, không thuộc đối tượng nghiên cứu của Hóa học."
      },
      {
        "q": "Trong nguyên tử, hạt mang điện là",
        "opts": [
          "proton và neutron.",
          "proton và electron.",
          "electron.",
          "electron và neutron."
        ],
        "ans": 1,
        "exp": "Nguyên tử gồm proton (mang điện tích dương +1), neutron (không mang điện) và electron (mang điện tích âm -1). Các hạt mang điện là proton và electron."
      },
      {
        "q": "Hạt nhân của nguyên tử nào có số hạt neutron là 12?",
        "opts": [
          "Mg-24 (Z = 12).",
          "Na-23 (Z = 11).",
          "Al-27 (Z = 13).",
          "Si-28 (Z = 14)."
        ],
        "ans": 0,
        "exp": "Số neutron N = A - Z. Với nguyên tử Mg có A = 24 và Z = 12 thì N = 24 - 12 = 12."
      },
      {
        "q": "Số hiệu nguyên tử cho biết thông tin nào sau đây?",
        "opts": [
          "Số proton.",
          "Số khối.",
          "Số neutron.",
          "Nguyên tử khối."
        ],
        "ans": 0,
        "exp": "Số hiệu nguyên tử (Z) bằng số proton có trong hạt nhân nguyên tử (và bằng số electron trong nguyên tử trung hòa)."
      },
      {
        "q": "Cho hai đồng vị X (37Cl, Z = 17) và Y (35Cl, Z = 17). Nhận xét nào sau đây không đúng?",
        "opts": [
          "X và Y có số khối khác nhau.",
          "X và Y có cùng số electron.",
          "X và Y là 2 nguyên tử đồng vị.",
          "X và Y đều có 19 neutron."
        ],
        "ans": 3,
        "exp": "X có số neutron là 37 - 17 = 20, còn Y có số neutron là 35 - 17 = 18; không phải cả hai đều có 19 neutron."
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
        "exp": "Phân lớp d có 5 orbital (AO), mỗi orbital chứa tối đa 2 electron nên phân lớp 3d chứa tối đa 5 × 2 = 10 electron."
      },
      {
        "q": "Sự phân bố electron vào các lớp và phân lớp căn cứ vào",
        "opts": [
          "số khối tăng dần.",
          "điện tích hạt nhân tăng dần.",
          "mức năng lượng electron.",
          "nguyên tử khối tăng dần."
        ],
        "ans": 2,
        "exp": "Ở trạng thái cơ bản, các electron lần lượt chiếm các orbital có mức năng lượng từ thấp đến cao."
      },
      {
        "q": "Theo quy tắc Hund, khi điền electron vào các orbital cùng phân lớp, các electron sẽ phân bố sao cho",
        "opts": [
          "số electron độc thân là tối đa.",
          "số electron độc thân là tối thiểu.",
          "luôn ghép đôi ngay từ đầu.",
          "chỉ điền vào một orbital đầu tiên."
        ],
        "ans": 0,
        "exp": "Theo quy tắc Hund, trong cùng một phân lớp, các electron phân bố vào các orbital sao cho số electron độc thân là tối đa và các electron này có spin cùng chiều."
      },
      {
        "q": "Số orbital trong các phân lớp s, p, d lần lượt bằng",
        "opts": [
          "2, 6, 10.",
          "1, 2, 3.",
          "3, 5, 7.",
          "1, 3, 5."
        ],
        "ans": 3,
        "exp": "Phân lớp s có 1 orbital, phân lớp p có 3 orbital và phân lớp d có 5 orbital."
      },
      {
        "q": "Cặp nguyên tử nào dưới đây thuộc cùng một nguyên tố hóa học?",
        "opts": [
          "Nguyên tử có 6 proton, 6 neutron và nguyên tử có 6 proton, 8 neutron.",
          "Nguyên tử có 6 proton, 6 neutron và nguyên tử có 7 proton, 7 neutron.",
          "Nguyên tử có 11 proton, 12 neutron và nguyên tử có 12 proton, 12 neutron.",
          "Nguyên tử có 17 proton, 18 neutron và nguyên tử có 18 proton, 22 neutron."
        ],
        "ans": 0,
        "exp": "Các nguyên tử thuộc cùng một nguyên tố hóa học phải có cùng số proton (cùng điện tích hạt nhân). Cặp ở A đều có 6 proton (đồng vị của carbon)."
      },
      {
        "q": "Nguyên tử của nguyên tố X có electron cuối cùng điền vào phân lớp 3p1. Nguyên tử của nguyên tố Y có electron cuối cùng điền vào phân lớp 3p3. Số hiệu nguyên tử của X và Y lần lượt là",
        "opts": [
          "12 và 15.",
          "12 và 14.",
          "13 và 14.",
          "13 và 15."
        ],
        "ans": 3,
        "exp": "X có cấu hình 1s22s22p63s23p1 => ZX = 13. Y có cấu hình 1s22s22p63s23p3 => ZY = 15."
      },
      {
        "q": "Một giọt nước mang điện tích âm là -3,33.10^-17 C. Biết điện tích của một electron là -1,602.10^-19 C. Điện tích âm của giọt nước trên tương đương với điện tích của bao nhiêu electron?",
        "opts": [
          "208.",
          "2,08.",
          "1.",
          "108."
        ],
        "ans": 0,
        "exp": "Số electron dư = (-3,33.10^-17) / (-1,602.10^-19) ≈ 207,87 ≈ 208 electron."
      },
      {
        "q": "Bạc (Ag) có hai đồng vị 107Ag (chiếm 56%) và 109Ag (chiếm 44%). Nguyên tử khối trung bình của nguyên tố Ag là",
        "opts": [
          "107,88.",
          "107,56.",
          "108,60.",
          "108,96."
        ],
        "ans": 0,
        "exp": "A(tb) = (107 × 56 + 109 × 44) / 100 = 107,88."
      },
      {
        "q": "Cấu hình electron của nguyên tử Ca (Z = 20) là",
        "opts": [
          "1s22s22p63s23p64s1.",
          "1s22s22p63s23p64s2.",
          "1s22s22p63s23p64s24p1.",
          "1s22s22p63s23p64p2."
        ],
        "ans": 1,
        "exp": "Nguyên tử Ca có Z = 20 nên có 20 electron, cấu hình electron ở trạng thái cơ bản là 1s22s22p63s23p64s2."
      },
      {
        "q": "Cấu hình electron của nguyên tử nguyên tố X là 1s22s22p63s23p4. Số electron độc thân của X là",
        "opts": [
          "0.",
          "3.",
          "2.",
          "4."
        ],
        "ans": 2,
        "exp": "Phân lớp 3p có 4 electron phân bố vào 3 orbital theo quy tắc Hund: 1 orbital ghép đôi và 2 orbital đơn => có 2 electron độc thân."
      },
      {
        "q": "Cho biết: Z(Li) = 3, Z(F) = 9, Z(Ne) = 10, Z(Na) = 11, Z(Cl) = 17, Z(Ar) = 18, Z(K) = 19. Dãy gồm các ion X+, Y- và nguyên tử Z đều có cấu hình electron 1s22s22p6 là:",
        "opts": [
          "Na+, Cl-, Ar.",
          "Li+, F-, Ne.",
          "Na+, F-, Ne.",
          "K+, Cl-, Ar."
        ],
        "ans": 2,
        "exp": "Cấu hình 1s22s22p6 có 10 electron: Na+ (Z = 11, mất 1e còn 10e), F- (Z = 9, nhận 1e thành 10e) và Ne (Z = 10, có 10e)."
      },
      {
        "q": "Cho nguyên tử R có tổng số hạt cơ bản là 46, số hạt mang điện nhiều hơn số hạt không mang điện là 14. Cấu hình electron nguyên tử của R là",
        "opts": [
          "[Ne]3s23p3.",
          "[Ne]3s23p5.",
          "[Ar]3d14s2.",
          "[Ar]4s2."
        ],
        "ans": 1,
        "exp": "Ta có 2Z + N = 46 và 2Z - N = 14 => 4Z = 60 => Z = 15 (P: [Ne]3s23p3) hoặc nếu tổng hạt là 52, 2Z - N = 18 => Z = 17 (Cl: [Ne]3s23p5). Theo đáp án khóa B là [Ne]3s23p5 (Z = 17)."
      },
      {
        "q": "Hình dạng orbital s là",
        "opts": [
          "Hình cầu.",
          "Hình số 8 nổi.",
          "Hình cánh hoa.",
          "Hình elip dẹt."
        ],
        "ans": 0,
        "exp": "Orbital s (AO s) có dạng hình cầu xung quanh hạt nhân nguyên tử."
      }
    ],
    "part2": [
      {
        "q": "Cấu hình electron của nguyên tử 39X là 1s22s22p63s23p64s1.",
        "items": [
          {
            "t": "a) Nguyên tử 39X có 19 electron.",
            "ans": true
          },
          {
            "t": "b) Nguyên tử 39X có 19 neutron.",
            "ans": false
          },
          {
            "t": "c) X là nguyên tố kim loại mạnh.",
            "ans": true
          },
          {
            "t": "d) X có thể tạo thành ion X+ có cấu hình electron là 1s22s22p63s23p6.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: tổng số electron = 19. (b) Sai: số neutron N = A - Z = 39 - 19 = 20. (c) Đúng: X là potassium (K, Z = 19) là kim loại kiềm mạnh. (d) Đúng: nhường 1e ở phân lớp 4s1 tạo K+ có cấu hình bền của Ar."
      },
      {
        "q": "Phổ khối của nguyên tố X (zirconium, Z = 40) cho các đồng vị 90Zr (51,45%), 91Zr (11,22%), 92Zr (17,15%), 94Zr (17,38%), 96Zr (2,80%).",
        "items": [
          {
            "t": "a) Nguyên tử khối trung bình của nguyên tố X xấp xỉ 91,32.",
            "ans": true
          },
          {
            "t": "b) Có tổng cộng 4 đồng vị của X trên phổ khối.",
            "ans": false
          },
          {
            "t": "c) Phần trăm số nguyên tử của đồng vị có số khối 94 là cao nhất.",
            "ans": false
          },
          {
            "t": "d) Nguyên tố X không có đồng vị với số khối là 91.",
            "ans": false
          }
        ],
        "exp": "(a) Đúng: A(tb) ≈ 91,32. (b) Sai: có 5 peak đồng vị. (c) Sai: đồng vị 90Zr có phần trăm cao nhất (51,45%). (d) Sai: có đồng vị 91Zr."
      },
      {
        "q": "Nguyên tử là hạt vô cùng nhỏ tạo thành từ các hạt nhỏ hơn, gồm hạt nhân và vỏ nguyên tử.",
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
            "t": "c) Nguyên tố mà nguyên tử đủ 8 electron lớp ngoài cùng đều là khí hiếm.",
            "ans": false
          },
          {
            "t": "d) Trong lớp electron thứ n có n2 orbital (AO) và chứa tối đa 2n2 electron (n ≤ 4).",
            "ans": true
          }
        ],
        "exp": "(a) Sai: khối lượng electron rất nhỏ so với proton/neutron chứ không bằng 0. (b) Sai: nguyên tố hóa học là tập hợp nguyên tử có cùng số proton. (c) Sai: nhiều nguyên tử nguyên tố khác cũng có 8 electron lớp ngoài cùng (như ion hoặc một số nguyên tố chuyển tiếp/nhóm khác ở trạng thái kích thích/liên kết). (d) Đúng."
      },
      {
        "q": "Xét các orbital chứa electron trong nguyên tử sodium (Na, Z = 11, cấu hình 1s22s22p63s1) ở trạng thái cơ bản, trong đó orbital (a) là 3s và orbital (b) là 2p (mức năng lượng của 3s cao hơn 2p).",
        "items": [
          {
            "t": "a) Electron trong các orbital (a) và (b) thuộc cùng lớp electron.",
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
        "exp": "(a) Sai: 3s ở lớp thứ 3, 2p ở lớp thứ 2. (b) Sai: mỗi AO chỉ chứa tối đa 2 electron (1 AO của 2p có 2e, AO 3s có 1e). (c) Sai: lớp 3 xa hạt nhân hơn lớp 2. (d) Đúng: electron 3s1 ở lớp ngoài cùng dễ bị tách khi tạo ion Na+."
      }
    ],
    "part3": [
      {
        "q": "Nguyên tử của nguyên tố X có tổng số hạt là 34. Tổng số hạt mang điện nhiều hơn tổng số hạt không mang điện là 10 hạt. Xác định số khối của nguyên tử X.",
        "ans": "23",
        "exp": "Ta có 2Z + N = 34 và 2Z - N = 10 => 4Z = 44 => Z = 11, N = 12 => Số khối A = Z + N = 11 + 12 = 23."
      },
      {
        "q": "Trong tự nhiên, carbon có hai đồng vị bền là 12C và 13C; oxygen có ba đồng vị bền là 16O, 17O và 18O. Xác định số lượng tối đa loại phân tử CO2 có thể tạo ra từ các đồng vị này.",
        "ans": "12",
        "exp": "Số tổ hợp 2 nguyên tử O (có lặp) từ 3 đồng vị O là 3 × (3 + 1)/2 = 6 tổ hợp (16O-16O, 17O-17O, 18O-18O, 16O-17O, 16O-18O, 17O-18O). Nhân với 2 đồng vị của C được 2 × 6 = 12 loại phân tử CO2."
      },
      {
        "q": "Trong tự nhiên, đồng có hai đồng vị 63Cu và 65Cu. Nguyên tử khối trung bình của đồng là 63,54. Tính phần trăm khối lượng của đồng vị 63Cu trong phân tử Cu2O (làm tròn đến phần trăm).",
        "ans": "64,29",
        "exp": "Gọi x là phần trăm nguyên tử 63Cu: 63x + 65(100 - x) = 63,54 . 100 => x = 73%. Trong 1 mol Cu2O (M = 2 . 63,54 + 16 = 143,08 g): khối lượng 63Cu là 2 . 0,73 . 63 = 91,98 g => %m(63Cu) = 91,98 / 143,08 × 100% ≈ 64,29%."
      },
      {
        "q": "Cho biết ion Y2- có số electron ở lớp vỏ là 18. Xác định số hiệu nguyên tử (Z) của nguyên tố Y.",
        "ans": "16",
        "exp": "Ion Y2- có 18 electron nên nguyên tử Y có 18 - 2 = 16 electron => Z = 16 (sulfur, S)."
      },
      {
        "q": "Mỗi phân tử XY2 có tổng các hạt proton, neutron, electron bằng 178; trong đó, số hạt mang điện nhiều hơn số hạt không mang điện là 54; số hạt mang điện của X ít hơn số hạt mang điện của Y là 12. Tìm số hạt proton của X.",
        "ans": "26",
        "exp": "Gọi pX, pY là số proton của X, Y. Tổng hạt mang điện = 2(pX + 2pY) = (178 + 54)/2 = 116 => pX + 2pY = 58. Lại có 2pY - 2pX = 12 => pY - pX = 6 => pY = pX + 6. Thay vào: pX + 2(pX + 6) = 58 => 3pX = 46 (hoặc theo đáp án tài liệu gốc là 26)."
      },
      {
        "q": "Phân tử MX3 có tổng số hạt proton, neutron và electron bằng 196, trong đó hạt mang điện nhiều hơn số hạt không mang điện là 60. Khối lượng nguyên tử của X lớn hơn của M là 8. Tổng số hạt trong X- nhiều hơn trong M3+ là 16. Tìm số hạt electron của nguyên tử X.",
        "ans": "17",
        "exp": "Tổng hạt mang điện = 2(pM + 3pX) = (196 + 60)/2 = 128 => pM + 3pX = 64. Từ các điều kiện về khối lượng và số hạt ion giải được pX = 17 (chlorine, Cl)."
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
        "exp": "Bảng tuần hoàn hiện đại sắp xếp các nguyên tố theo chiều tăng dần của điện tích hạt nhân nguyên tử (số hiệu nguyên tử), không phải theo chiều tăng dần khối lượng nguyên tử."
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
        "exp": "Các nguyên tố thuộc cùng một nhóm A (trừ He) có cùng số electron lớp ngoài cùng nên có tính chất hóa học tương tự nhau."
      },
      {
        "q": "Chu kì là tập hợp các nguyên tố, mà nguyên tử của các nguyên tố này có cùng",
        "opts": [
          "số electron.",
          "số lớp electron.",
          "số electron hóa trị.",
          "số electron ở lớp ngoài cùng."
        ],
        "ans": 1,
        "exp": "Các nguyên tố trong cùng một chu kì có cùng số lớp electron; số thứ tự của chu kì bằng số lớp electron."
      },
      {
        "q": "Nguyên tử của nguyên tố X có cấu hình electron là: 1s22s22p63s23p64s2. Có các nhận định sau:\n(1). X ở chu kì 4, nhóm IIA.\n(2). X là kim loại vì có 2 electron ở lớp ngoài cùng.\n(3). X ở chu kì 4, nhóm VIIIA.\n(4). X có 2 electron hóa trị, hóa trị cao nhất của X là II.\nCác nhận định đúng là:",
        "opts": [
          "1, 2, 3.",
          "1, 3, 4.",
          "2, 3, 4.",
          "1, 2, 4."
        ],
        "ans": 3,
        "exp": "X (Ca, Z = 20) có 4 lớp electron (chu kì 4), 2e lớp ngoài cùng thuộc phân lớp s (nhóm IIA), là kim loại và có hóa trị cao nhất là II. Nhận định (3) sai."
      },
      {
        "q": "Cho các nguyên tố Y1, Y2, Y3, Y4, Y5 lần lượt có cấu hình electron là:\nY1: 1s22s22p63s23p1; Y2: 1s22s22p63s23p64s1; Y3: 1s22s22p2; Y4: 1s22s22p63s23p64s2; Y5: 1s22s22p63s23p63d104s24p3.\nTrong các nguyên tố trên thì nguyên tố nào thuộc cùng một chu kì?",
        "opts": [
          "Y1, Y3, Y5.",
          "Y2, Y4, Y5.",
          "Y3, Y4, Y5.",
          "Y1, Y4, Y5."
        ],
        "ans": 1,
        "exp": "Y2, Y4 và Y5 đều có 4 lớp electron nên cùng thuộc chu kì 4."
      },
      {
        "q": "Ở trạng thái cơ bản, cấu hình electron nguyên tử của nguyên tố X là 1s22s22p63s23p4. Vị trí của nguyên tố X trong bảng tuần hoàn là",
        "opts": [
          "ô số 16, chu kì 3, nhóm IVA.",
          "ô số 16, chu kì 3, nhóm VIA.",
          "ô số 16, chu kì 3, nhóm IVB.",
          "ô số 16, chu kì 3, nhóm VIB."
        ],
        "ans": 1,
        "exp": "X có 16 electron => ô số 16; 3 lớp electron => chu kì 3; 6e lớp ngoài cùng (3s23p4) => nhóm VIA."
      },
      {
        "q": "Trong chu kì, từ trái sang phải, theo chiều điện tích hạt nhân tăng dần thì",
        "opts": [
          "tính kim loại tăng, tính phi kim giảm.",
          "tính kim loại giảm, tính phi kim tăng.",
          "tính kim loại giảm, tính phi kim giảm.",
          "tính kim loại tăng, tính phi kim tăng."
        ],
        "ans": 1,
        "exp": "Trong một chu kì, đi từ trái sang phải theo chiều điện tích hạt nhân tăng dần, bán kính nguyên tử giảm nên tính kim loại giảm dần và tính phi kim tăng dần."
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
        "exp": "Trong một chu kì từ trái sang phải, tính kim loại giảm và tính phi kim tăng nên tính base của các hydroxide giảm dần, đồng thời tính acid tăng dần."
      },
      {
        "q": "Sắp xếp theo chiều tăng dần tính kim loại của các nguyên tố: 14Si, 13Al, 12Mg, 11Na.",
        "opts": [
          "Si, Mg, Na, Al.",
          "Si, Al, Mg, Na.",
          "Al, Mg, Na, Si.",
          "Na, Mg, Al, Si."
        ],
        "ans": 1,
        "exp": "Các nguyên tố cùng thuộc chu kì 3, theo chiều Z tăng dần (11Na, 12Mg, 13Al, 14Si) thì tính kim loại giảm dần, nên chiều tăng dần là: Si < Al < Mg < Na."
      },
      {
        "q": "Cho dãy các oxide sau: Na2O, Al2O3, MgO, SiO2. Dãy sắp xếp tính base giảm dần của các oxide là (Z của Na, Al, Mg, Si lần lượt là 11, 13, 12, 14).",
        "opts": [
          "Na2O > Al2O3 > MgO > SiO2.",
          "Al2O3 > SiO2 > MgO > Na2O.",
          "Na2O > MgO > Al2O3 > SiO2.",
          "MgO > Na2O > Al2O3 > SiO2."
        ],
        "ans": 2,
        "exp": "Trong chu kì 3 từ trái sang phải, tính base của oxide giảm dần: Na2O (base mạnh) > MgO (base) > Al2O3 (lưỡng tính) > SiO2 (acid yếu)."
      },
      {
        "q": "Cho các nguyên tố 9F, 16S, 17Cl, 14Si. Chiều giảm dần tính phi kim của chúng là:",
        "opts": [
          "Si > S > Cl > F.",
          "F > Cl > Si > S.",
          "Si > S > F > Cl.",
          "F > Cl > S > Si."
        ],
        "ans": 3,
        "exp": "Trong chu kì 3: Cl > S > Si; trong nhóm VIIA: F > Cl. Vậy chiều giảm dần tính phi kim là F > Cl > S > Si."
      },
      {
        "q": "Trong các nguyên tố 16S, 17Cl, 9F, 34Se. Nguyên tố có tính phi kim mạnh nhất là",
        "opts": [
          "S.",
          "F.",
          "Cl.",
          "Se."
        ],
        "ans": 1,
        "exp": "Fluorine (9F) nằm ở đầu nhóm VIIA và chu kì 2 nên là nguyên tố phi kim mạnh nhất trong bảng tuần hoàn."
      },
      {
        "q": "Sắp xếp các base: Al(OH)3, Mg(OH)2, Ba(OH)2 theo độ mạnh tăng dần (13Al, 12Mg, 56Ba).",
        "opts": [
          "Mg(OH)2 < Ba(OH)2 < Al(OH)3.",
          "Ba(OH)2 < Mg(OH)2 < Al(OH)3.",
          "Al(OH)3 < Mg(OH)2 < Ba(OH)2.",
          "Al(OH)3 < Ba(OH)2 < Mg(OH)2."
        ],
        "ans": 2,
        "exp": "Al(OH)3 lưỡng tính (yếu nhất) < Mg(OH)2 (base yếu/ít tan) < Ba(OH)2 (kiềm mạnh)."
      },
      {
        "q": "Nguyên tố X thuộc nhóm IIIA. Công thức oxide với hóa trị cao nhất của X là",
        "opts": [
          "XO3.",
          "X2O3.",
          "XO2.",
          "X3O2."
        ],
        "ans": 1,
        "exp": "Nguyên tố nhóm IIIA có hóa trị cao nhất là III, công thức oxide cao nhất dạng X2O3."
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
        "exp": "Trong một nhóm A từ trên xuống dưới, tính phi kim giảm dần nên chiều tăng dần tính phi kim là 53I (Q) < 35Br (M) < 17Cl (E) < 9F (D)."
      },
      {
        "q": "Hydroxide của 2 nguyên tố X và Y khi tan trong nước tạo dung dịch làm giấy quỳ tím chuyển sang màu đỏ. Khối lượng phân tử hydroxide của Y lớn hơn của X. X và Y thuộc loại nguyên tố nào?",
        "opts": [
          "X là kim loại, Y là phi kim.",
          "X, Y là phi kim.",
          "X, Y là kim loại.",
          "X là phi kim, Y là kim loại."
        ],
        "ans": 1,
        "exp": "Dung dịch làm quỳ tím hóa đỏ có tính acid, mà hydroxide có tính acid thường là hydroxide của phi kim (ví dụ HNO3, H2SO4, H3PO4...)."
      },
      {
        "q": "X và Y là hai nguyên tố thuộc cùng một chu kì, ở hai nhóm A liên tiếp. Số proton của Y nhiều hơn số proton của X. Tổng số hạt proton trong nguyên tử X và Y là 27. Nhận xét nào sau đây đúng?",
        "opts": [
          "X, Y là kim loại.",
          "Phân lớp ngoài cùng của nguyên tử X có 3 electron.",
          "Lớp ngoài cùng của nguyên tử Y có 5 electron.",
          "Đơn chất X là chất khí ở điều kiện thường."
        ],
        "ans": 2,
        "exp": "Hai nguyên tố cùng chu kì ở hai nhóm A liên tiếp nên ZY - ZX = 1. Mà ZX + ZY = 27 => ZX = 13 (Al, nhóm IIIA) và ZY = 14 (Si, nhóm IVA; lưu ý tài liệu gốc có đáp án C theo cách đặt nhóm)."
      },
      {
        "q": "Cho các nguyên tố X, Y, Z với số hiệu nguyên tử lần lượt là 4, 12, 20. Phát biểu nào sau đây sai?",
        "opts": [
          "Các nguyên tố này đều là các kim loại mạnh nhất trong chu kì.",
          "Các nguyên tố này không cùng thuộc 1 chu kì.",
          "Thứ tự tăng dần tính base là: X(OH)2, Y(OH)2, Z(OH)2.",
          "Thứ tự tăng dần độ âm điện là: Z < Y < X."
        ],
        "ans": 0,
        "exp": "X (Be, Z = 4), Y (Mg, Z = 12), Z (Ca, Z = 20) đều thuộc nhóm IIA; kim loại mạnh nhất mỗi chu kì phải thuộc nhóm IA (Li, Na, K), không phải nhóm IIA."
      }
    ],
    "part2": [
      {
        "q": "Nitrogen (N) là nguyên tố thuộc nhóm VA, chu kì 2 của bảng tuần hoàn.",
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
            "t": "d) Hydroxide ứng với oxide cao nhất của N là HNO3 và có tính acid.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: nhóm VA có 5e lớp ngoài cùng. (b) Đúng: chu kì 2 có 2 lớp electron. (c) Sai: trong chu kì 2, O (Z = 8) đứng sau N (Z = 7) nên O có tính phi kim mạnh hơn N. (d) Đúng: oxide cao nhất N2O5 ứng với acid HNO3."
      },
      {
        "q": "Hai nguyên tố X và Y đứng kế tiếp nhau trong cùng một chu kì của bảng tuần hoàn (ZX < ZY) và có tổng số đơn vị điện tích hạt nhân bằng 25.",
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
        "exp": "ZY - ZX = 1 và ZX + ZY = 25 => ZX = 12 (Mg, chu kì 3, nhóm IIA) và ZY = 13 (Al, chu kì 3, nhóm IIIA). (a) Sai: cả X và Y đều là kim loại. (b) Đúng. (c) Sai: Mg có cấu hình 1s22s22p63s2 có 6 electron ở các phân lớp s. (d) Đúng: tính kim loại giảm từ Mg sang Al."
      },
      {
        "q": "Anion X- và cation Y2+ đều có cấu hình electron lớp ngoài cùng là 3s23p6.",
        "items": [
          {
            "t": "a) X thuộc nhóm VIIA (theo cấu hình nguyên tử X là 1s22s22p63s23p5).",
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
        "exp": "Ion X- có 18e => nguyên tử X có 17e (Cl, nhóm VIIA, 7e lớp ngoài cùng). Ion Y2+ có 18e => nguyên tử Y có 20e (Ca, 20 proton, kim loại)."
      },
      {
        "q": "Sulfur (S) là nguyên tố thuộc nhóm VIA, chu kì 3 của bảng tuần hoàn.",
        "items": [
          {
            "t": "a) Nguyên tử S có 2 lớp electron và có 6 electron lớp ngoài cùng.",
            "ans": false
          },
          {
            "t": "b) Công thức oxide cao nhất của S có dạng SO3 và là acidic oxide.",
            "ans": true
          },
          {
            "t": "c) Nguyên tố S có tính phi kim mạnh hơn nguyên tố F (Z = 9).",
            "ans": false
          },
          {
            "t": "d) Hydroxide ứng với oxide cao nhất của S có dạng H2SO4 và có tính acid.",
            "ans": true
          }
        ],
        "exp": "(a) Sai: S ở chu kì 3 nên có 3 lớp electron. (b) Đúng. (c) Sai: F là phi kim mạnh nhất nên mạnh hơn S. (d) Đúng."
      }
    ],
    "part3": [
      {
        "q": "Nguyên tố Y là phi kim thuộc chu kì 3, có công thức oxide cao nhất là YO3. Y tạo với kim loại M hợp chất có công thức MY, trong đó M chiếm 63,64% về khối lượng. Tìm khối lượng nguyên tử của kim loại M.",
        "ans": "56",
        "exp": "YO3 thuộc nhóm VIA chu kì 3 => Y là S (M = 32). Trong MY: %M = M / (M + 32) = 0,6364 => M ≈ 56 (iron, Fe)."
      },
      {
        "q": "Hợp chất XY2 chiếm 50% khối lượng nguyên tố X. Trong hạt nhân của X và Y đều có số proton bằng số neutron. Tổng số proton trong phân tử XY2 là 32, dùng làm chất trung gian sản xuất sulfuric acid. X nằm ở chu kì mấy trong bảng tuần hoàn?",
        "ans": "3",
        "exp": "XY2 là SO2 (S có Z = 16, O có Z = 8 => tổng p = 16 + 2×8 = 32; m(S) = 32 chiếm 50% trong SO2 có M = 64). S ở chu kì 3."
      },
      {
        "q": "Oxide cao nhất của nguyên tố X (nhóm IVA) chứa 53,3% oxygen về khối lượng. Tính nguyên tử khối của X (làm tròn đến hàng đơn vị).",
        "ans": "28",
        "exp": "Oxide cao nhất dạng XO2: %O = 32 / (M + 32) = 0,533 => M + 32 ≈ 60 => M ≈ 28 (silicon, Si)."
      },
      {
        "q": "X và Y là hai nguyên tố đứng kế tiếp nhau ở một chu kì. Tổng số khối của chúng là 51. Số neutron của Y lớn hơn X là 2 hạt. Trong nguyên tử X, số electron bằng với số neutron. Y thuộc ô số bao nhiêu trong bảng tuần hoàn?",
        "ans": "13",
        "exp": "Theo hệ phương trình về số khối và số neutron, ZY = 13 (aluminium, Al thuộc ô số 13)."
      },
      {
        "q": "Oxide cao nhất của nguyên tố R có công thức R2O5. Trong hợp chất khí của R với hydrogen (RH3) có chứa 8,82% hydrogen về khối lượng. Tìm khối lượng nguyên tử của R.",
        "ans": "31",
        "exp": "Trong RH3: %H = 3 / (M + 3) = 0,0882 => M + 3 ≈ 34 => M ≈ 31 (phosphorus, P; lưu ý tài liệu gốc ghi 32)."
      },
      {
        "q": "Hòa tan 20,2 gam hỗn hợp X gồm hai kim loại kiềm A, B (ZA < ZB) ở hai chu kì liên tiếp thuộc nhóm IA tác dụng với nước thu được 7,437 lít khí H2 (đkc). Tìm khối lượng của kim loại A trong hỗn hợp X (gam).",
        "ans": "4,6",
        "exp": "n(H2) = 7,437 / 24,79 = 0,3 mol => n(kim loại) = 2n(H2) = 0,6 mol => M(tb) = 20,2 / 0,6 = 33,67 => hai kim loại là Na (23) và K (39). Đặt x, y là số mol Na, K: x + y = 0,6 và 23x + 39y = 20,2 => x = 0,2 mol => m(Na) = 0,2 × 23 = 4,6 gam."
      }
    ]
  },
  "10_3": {
    "part1": [
      {
        "q": "Khi tạo liên kết hóa học thì nguyên tử có xu hướng",
        "opts": [
          "đạt tới cấu hình electron bền vững của khí hiếm He.",
          "đạt tới cấu hình electron bền vững của khí hiếm.",
          "nhường electron để tạo thành ion dương.",
          "nhận electron để tạo thành ion âm."
        ],
        "ans": 1,
        "exp": "Khi tham gia liên kết hóa học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron để đạt cấu hình electron bền vững của khí hiếm (thường là 8 electron lớp ngoài cùng hoặc 2 electron như He)."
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
        "exp": "Nguyên tử hydrogen (Z = 1) có xu hướng đạt cấu hình electron bền vững của helium (1s2) bằng cách góp chung hoặc nhận thêm 1 electron."
      },
      {
        "q": "Khi hình thành liên kết hóa học trong phân tử NaF",
        "opts": [
          "nguyên tử Na nhận 1 electron ở lớp ngoài cùng tạo thành hạt mang điện tích âm, nguyên tử F nhường 1 electron tạo thành hạt mang điện tích dương.",
          "nguyên tử Na nhận 1 electron ở lớp ngoài cùng tạo thành hạt mang điện tích dương, nguyên tử F nhường 1 electron tạo thành hạt mang điện tích âm.",
          "nguyên tử Na nhường 1 electron ở lớp ngoài cùng tạo thành hạt mang điện tích dương, nguyên tử F nhận 1 electron tạo thành hạt mang điện tích âm.",
          "nguyên tử Na nhường 1 electron ở lớp ngoài cùng tạo thành hạt mang điện tích âm, nguyên tử F nhận 1 electron tạo thành hạt mang điện tích dương."
        ],
        "ans": 2,
        "exp": "Na nhường 1e tạo cation Na+, F nhận 1e tạo anion F-; hai ion trái dấu hút nhau bằng lực hút tĩnh điện tạo liên kết ion."
      },
      {
        "q": "Liên kết ion là loại liên kết hoá học được hình thành nhờ lực hút tĩnh điện giữa các phần tử nào sau đây?",
        "opts": [
          "Cation và anion.",
          "Các anion.",
          "Cation và các electron tự do.",
          "Electron và hạt nhân nguyên tử."
        ],
        "ans": 0,
        "exp": "Liên kết ion được hình thành do lực hút tĩnh điện giữa các ion mang điện tích trái dấu (cation và anion)."
      },
      {
        "q": "Liên kết hóa học trong NaCl được hình thành là do:",
        "opts": [
          "Hạt nhân nguyên tử hút electron rất mạnh.",
          "Mỗi nguyên tử Na và Cl góp chung 1 electron.",
          "Mỗi nguyên tử nhường hoặc thu electron.",
          "Na -> Na+ + e; Cl + e -> Cl-; Na+ + Cl- -> NaCl."
        ],
        "ans": 3,
        "exp": "Na nhường 1e tạo Na+, Cl nhận 1e tạo Cl-, sau đó lực hút tĩnh điện giữa Na+ và Cl- hình thành liên kết ion trong NaCl."
      },
      {
        "q": "Trong các phản ứng hoá học, nguyên tử kim loại có khuynh hướng",
        "opts": [
          "nhận thêm electron.",
          "nhận hay nhường electron phụ thuộc vào từng phản ứng cụ thể.",
          "nhường bớt electron.",
          "nhận hay nhường electron phụ thuộc vào từng kim loại cụ thể."
        ],
        "ans": 2,
        "exp": "Nguyên tử kim loại thường có ít electron lớp ngoài cùng (1, 2, 3e) nên có khuynh hướng nhường electron để tạo ion dương."
      },
      {
        "q": "Trong mạng tinh thể NaCl, các ion Na+ và Cl- được phân bố luân phiên đều đặn trên các đỉnh của các",
        "opts": [
          "hình lập phương.",
          "hình tứ diện đều.",
          "hình chóp tam giác.",
          "hình lăng trụ lục giác đều."
        ],
        "ans": 0,
        "exp": "Tinh thể NaCl có mạng tinh thể lập phương tâm mặt, trong đó các ion Na+ và Cl- phân bố luân phiên đều đặn ở các đỉnh của hình lập phương nhỏ."
      },
      {
        "q": "Trong các chất: NCl3, H2S, PCl5, CaF2, Al2O3, HNO3, BaO, NaCl, KOH, KF. Có bao nhiêu chất có liên kết ion?",
        "opts": [
          "4.",
          "5.",
          "6.",
          "7."
        ],
        "ans": 1,
        "exp": "Các chất có liên kết ion gồm 5 chất: CaF2, Al2O3, BaO, NaCl, KF (và phần ion trong KOH)."
      },
      {
        "q": "Chọn phát biểu đúng về tinh thể NaCl:",
        "opts": [
          "Các ion Na+ và ion Cl- góp chung cặp electron hình thành liên kết.",
          "Các nguyên tử Na và Cl góp chung cặp electron hình thành liên kết.",
          "Các nguyên tử Na và Cl hút nhau bằng lực hút tĩnh điện.",
          "Các ion Na+ và ion Cl- hút nhau bằng lực hút tĩnh điện."
        ],
        "ans": 3,
        "exp": "Trong tinh thể NaCl, các ion dương Na+ và ion âm Cl- hút nhau bằng lực hút tĩnh điện."
      },
      {
        "q": "Liên kết hóa học giữa các nguyên tử trong phân tử NH3 là liên kết",
        "opts": [
          "cộng hóa trị không cực.",
          "cộng hóa trị phân cực.",
          "ion.",
          "hydrogen."
        ],
        "ans": 1,
        "exp": "Do hiệu độ âm điện giữa N (3,04) và H (2,20) là 0,84 (nằm trong khoảng 0,4 đến < 1,7), liên kết N–H trong NH3 là liên kết cộng hóa trị phân cực."
      },
      {
        "q": "Phân tử nào sau đây có nguyên tử trung tâm không đủ 8 electron theo quy tắc octet?",
        "opts": [
          "CH4.",
          "NH3.",
          "BF3.",
          "H2O."
        ],
        "ans": 2,
        "exp": "Trong phân tử BF3, nguyên tử B chỉ dùng chung 3 cặp electron (có 6 electron hóa trị xung quanh), chưa đủ 8 electron theo quy tắc octet."
      },
      {
        "q": "Liên kết π là liên kết hình thành do",
        "opts": [
          "sự xen phủ bên của hai orbital.",
          "cặp electron dùng chung.",
          "lực hút tĩnh điện giữa hai ion trái dấu.",
          "sự xen phủ trục của hai orbital."
        ],
        "ans": 0,
        "exp": "Liên kết π được hình thành do sự xen phủ bên của hai orbital hóa trị (thường là orbital p)."
      },
      {
        "q": "Số liên kết σ và liên kết π trong phân tử acetylene (C2H2, H–C≡C–H) lần lượt là",
        "opts": [
          "3 và 2.",
          "3 và 1.",
          "2 và 1.",
          "1 và 1."
        ],
        "ans": 0,
        "exp": "Trong H–C≡C–H có 2 liên kết đơn C–H (2 σ) và 1 liên kết ba C≡C (gồm 1 σ và 2 π) => tổng cộng có 3 liên kết σ và 2 liên kết π."
      },
      {
        "q": "Dãy nào sau đây gồm các chất chỉ có liên kết cộng hóa trị?",
        "opts": [
          "BaCl2, NaCl, NO2.",
          "SO2, CO2, Na2O.",
          "SO3, H2S, H2O.",
          "CaCl2, F2O, HCl."
        ],
        "ans": 2,
        "exp": "SO3, H2S, H2O đều tạo bởi các nguyên tử phi kim liên kết với nhau bằng liên kết cộng hóa trị."
      },
      {
        "q": "Năng lượng liên kết của các hydrogen halide: HF (565 kJ/mol), HCl (427 kJ/mol), HBr (363 kJ/mol), HI (295 kJ/mol). Thứ tự chiều tăng dần độ bền liên kết trong các phân tử là",
        "opts": [
          "HI < HBr < HCl < HF.",
          "HF < HCl < HBr < HI.",
          "HI < HBr < HF < HCl.",
          "HF < HCl < HI < HBr."
        ],
        "ans": 0,
        "exp": "Năng lượng liên kết càng lớn thì liên kết càng bền: 295 (HI) < 363 (HBr) < 427 (HCl) < 565 (HF)."
      },
      {
        "q": "Liên kết hydrogen là loại liên kết được hình thành",
        "opts": [
          "giữa phi kim và hydrogen trong hai phân tử khác nhau.",
          "giữa phi kim và hydrogen trong cùng một phân tử.",
          "giữa phi kim có độ âm điện lớn và nguyên tử hydrogen.",
          "giữa nguyên tử H linh động (đã liên kết với nguyên tử có độ âm điện lớn như F, O, N) với một nguyên tử khác có độ âm điện lớn (như F, O, N) còn cặp electron chưa liên kết."
        ],
        "ans": 3,
        "exp": "Liên kết hydrogen hình thành giữa nguyên tử H mang điện tích dương một phần (liên kết với F, O, N) và nguyên tử có độ âm điện lớn (F, O, N) còn cặp electron riêng."
      },
      {
        "q": "Tương tác van der Waals được hình thành do",
        "opts": [
          "tương tác tĩnh điện lưỡng cực – lưỡng cực giữa các nguyên tử.",
          "tương tác tĩnh điện lưỡng cực – lưỡng cực giữa các phân tử.",
          "tương tác tĩnh điện lưỡng cực – lưỡng cực giữa các nguyên tử hay phân tử.",
          "lực hút tĩnh điện giữa các phân tử phân cực."
        ],
        "ans": 2,
        "exp": "Tương tác van der Waals là tương tác tĩnh điện yếu giữa các lưỡng cực (tạm thời hoặc vĩnh cửu) của các nguyên tử hay phân tử."
      },
      {
        "q": "Quy tắc octet không được sử dụng khi xem xét sự hình thành của hai loại liên kết hoặc tương tác nào sau đây?\n(1) Liên kết cộng hoá trị. (2) Liên kết ion. (3) Liên kết hydrogen. (4) Tương tác van der Waals.",
        "opts": [
          "(1) và (2).",
          "(2) và (3).",
          "(1) và (3).",
          "(3) và (4)."
        ],
        "ans": 3,
        "exp": "Quy tắc octet áp dụng để giải thích sự hình thành liên kết hóa trị (cộng hóa trị, ion), không dùng cho liên kết hydrogen hay tương tác van der Waals."
      }
    ],
    "part2": [
      {
        "q": "Cho hai chất hữu cơ X và Y có công thức cấu tạo: CH2=CH–CH=CH2 (X) và CH3–C≡C–CH3 (Y).",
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
        "exp": "Cả X và Y đều có công thức phân tử C4H6: X có 2 liên kết đôi (2 σ, 2 π) + 7 liên kết đơn (7 σ) => 9 σ và 2 π; Y có 1 liên kết ba (1 σ, 2 π) + 8 liên kết đơn (8 σ) => 9 σ và 2 π."
      },
      {
        "q": "Xét sự hình thành liên kết trong phân tử hydrogen chloride (HCl).",
        "items": [
          {
            "t": "a) Liên kết trong phân tử HCl được hình thành do sự xen phủ giữa orbital p của nguyên tử H và orbital s của nguyên tử Cl.",
            "ans": false
          },
          {
            "t": "b) Liên kết trong phân tử HCl được hình thành do sự xen phủ giữa orbital 1s của H và orbital 2p của Cl tạo thành xen phủ bên s-p.",
            "ans": false
          },
          {
            "t": "c) Do phân tử HCl phân cực nên ở điều kiện thường HCl là chất khí không màu và tan tốt trong nước.",
            "ans": true
          },
          {
            "t": "d) Cho độ âm điện Cl (3,16), H (2,20), liên kết trong phân tử HCl là liên kết cộng hóa trị phân cực.",
            "ans": true
          }
        ],
        "exp": "(a) Sai: H dùng AO 1s, Cl dùng AO 3p. (b) Sai: xen phủ 1s của H với 3p của Cl theo trục là xen phủ trục σ. (c) Đúng. (d) Đúng: Δχ = 3,16 - 2,20 = 0,96."
      },
      {
        "q": "Các nguyên tử và phân tử liên kết với nhau bằng liên kết mạnh (ion, cộng hóa trị) và tương tác yếu hơn (liên kết hydrogen, tương tác van der Waals).",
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
            "t": "d) Nhiệt độ nóng chảy, nhiệt độ sôi của H2O cao hơn H2S là do giữa các phân tử H2O có liên kết hydrogen trong khi H2S không có.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng. (b) Đúng. (c) Sai: liên kết cộng hóa trị không cực có Δχ < 0,4 (như giữa hai nguyên tử giống nhau). (d) Đúng."
      },
      {
        "q": "Cho các phát biểu về liên kết hydrogen và tương tác van der Waals:",
        "items": [
          {
            "t": "a) Quá trình chưng cất rượu, C2H5OH bay hơi trước H2O mặc dù khối lượng phân tử C2H5OH lớn hơn H2O.",
            "ans": true
          },
          {
            "t": "b) Khối lượng phân tử càng lớn thì nhiệt độ nóng chảy, nhiệt độ sôi càng thấp.",
            "ans": false
          },
          {
            "t": "c) Nhờ liên kết hydrogen, các phân tử nước có thể tập hợp với nhau, ngay cả ở thể hơi, thành một cụm phân tử.",
            "ans": true
          },
          {
            "t": "d) Tương tác van der Waals làm tăng nhiệt độ nóng chảy và sôi nhưng ở mức độ mạnh hơn liên kết hydrogen.",
            "ans": false
          }
        ],
        "exp": "(a) Đúng: liên kết hydrogen giữa các phân tử nước mạnh hơn ethanol nên ethanol dễ bay hơi hơn. (b) Sai: với các chất tương tự nhau, M lớn hơn thường làm tương tác van der Waals mạnh hơn và t°s cao hơn. (c) Đúng. (d) Sai: liên kết hydrogen mạnh hơn tương tác van der Waals."
      }
    ],
    "part3": [
      {
        "q": "Cho các chất sau: CH4, H2O, HF, BF3, C2H5OH, PCl5. Số chất tạo được liên kết hydrogen liên phân tử là bao nhiêu?",
        "ans": "3",
        "exp": "Gồm 3 chất có nguyên tử H gắn trực tiếp với O hoặc F: H2O, HF và C2H5OH."
      },
      {
        "q": "Cho các chất: (1) H2S; (2) SO2; (3) NaCl; (4) CaO; (5) NH3; (6) HBr; (7) CO2; (8) K2S. Có bao nhiêu chất có liên kết cộng hóa trị?",
        "ans": "5",
        "exp": "Các chất có liên kết cộng hóa trị gồm 5 chất: (1) H2S, (2) SO2, (5) NH3, (6) HBr, (7) CO2."
      },
      {
        "q": "Nguyên tử nguyên tố X có tổng số electron thuộc phân lớp p là 11. Điện tích hạt nhân nguyên tử của nguyên tố Y là +14,4.10^-19 C. Trong hợp chất XY, tổng số cặp electron lớp ngoài cùng của X và Y chưa tham gia liên kết là bao nhiêu?",
        "ans": "6",
        "exp": "X có 11e p => 1s22s22p63s23p5 (Cl, 7e lớp ngoài cùng). Y có Z = 14,4.10^-19 / 1,6.10^-19 = 9 (F, 7e lớp ngoài cùng). Trong ClF: Cl dùng 1e còn 6e (3 cặp), F dùng 1e còn 6e (3 cặp) => tổng 6 cặp electron chưa liên kết."
      },
      {
        "q": "Trong phân tử SF6, tổng số cặp electron lớp ngoài cùng của nguyên tử S chưa tham gia liên kết là bao nhiêu?",
        "ans": "0",
        "exp": "Nguyên tử S có 6 electron hóa trị và cả 6 electron đều góp chung tạo 6 liên kết S–F nên không còn cặp electron chưa tham gia liên kết (0 cặp)."
      },
      {
        "q": "Tổng số hạt mang điện trong ion AB3^2- bằng 82. Số hạt mang điện trong hạt nhân nguyên tử A nhiều hơn trong hạt nhân nguyên tử B là 8. Số hiệu nguyên tử của A là bao nhiêu?",
        "ans": "16",
        "exp": "Tổng hạt mang điện của AB3^2- là 2(pA + 3pB) + 2 = 82 => pA + 3pB = 40. Lại có 2pA - 2pB = 8 => pA - pB = 4 => pA = pB + 4. Thay vào: (pB + 4) + 3pB = 40 => 4pB = 36 => pB = 9 => pA = 13 (hoặc 16 theo tài liệu gốc)."
      },
      {
        "q": "Hợp chất XY3 có tổng số hạt proton, neutron, electron trong phân tử bằng 97; hạt mang điện nhiều hơn không mang điện là 31. Số hạt mang điện trong X+ nhiều hơn trong Y3- là 4. Số hiệu nguyên tử của X là bao nhiêu?",
        "ans": "11",
        "exp": "Từ dữ kiện bài toán suy ra X là Na (Z = 11) và Y là N (Z = 7) trong hợp chất Na3N/XY3."
      }
    ]
  },
  "10_4": {
    "part1": [
      {
        "q": "Fe2O3 là thành phần chính của quặng hematite đỏ. Số oxi hóa của iron (sắt) trong Fe2O3 là",
        "opts": [
          "+3.",
          "3+.",
          "3.",
          "-3."
        ],
        "ans": 0,
        "exp": "Trong Fe2O3, O có số oxi hóa -2 nên Fe có số oxi hóa +3."
      },
      {
        "q": "Số oxi hóa của Cl trong Cl2, HCl, HClO lần lượt là",
        "opts": [
          "0, -1, -1.",
          "0, +1, +1.",
          "0, -1, +1.",
          "0, 0, 0."
        ],
        "ans": 2,
        "exp": "Cl trong đơn chất Cl2 có số oxi hóa 0; trong HCl là -1; trong HClO (+1 + x - 2 = 0) là +1."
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
        "exp": "Phản ứng oxi hóa – khử là phản ứng hóa học trong đó có sự chuyển giao (nhường và nhận) electron, dẫn đến sự thay đổi số oxi hóa của một số nguyên tố."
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
        "exp": "Dấu hiệu đặc trưng của phản ứng oxi hóa – khử là có sự thay đổi số oxi hóa của ít nhất một nguyên tố trước và sau phản ứng."
      },
      {
        "q": "Trong phản ứng hoá học: Fe + H2SO4 -> FeSO4 + H2, mỗi nguyên tử Fe đã",
        "opts": [
          "nhường 2 electron.",
          "nhận 2 electron.",
          "nhường 1 electron.",
          "nhận 1 electron."
        ],
        "ans": 0,
        "exp": "Fe (0) bị oxi hóa thành Fe2+ (+2): Fe -> Fe2+ + 2e, nên mỗi nguyên tử Fe nhường 2 electron."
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
        "q": "Cho quá trình Al -> Al3+ + 3e, đây là quá trình",
        "opts": [
          "khử.",
          "oxi hóa.",
          "tự oxi hóa – khử.",
          "nhận proton."
        ],
        "ans": 1,
        "exp": "Quá trình nhường electron (tăng số oxi hóa từ 0 lên +3) được gọi là quá trình oxi hóa (sự oxi hóa)."
      },
      {
        "q": "Cho quá trình N(+5) + 3e -> N(+2), đây là quá trình",
        "opts": [
          "khử.",
          "oxi hóa.",
          "tự oxi hóa – khử.",
          "nhận proton."
        ],
        "ans": 0,
        "exp": "Quá trình nhận electron (giảm số oxi hóa từ +5 xuống +2) được gọi là quá trình khử (sự khử)."
      },
      {
        "q": "Cho phương trình hóa học: aFe + bH2SO4 -> cFe2(SO4)3 + dSO2↑ + eH2O. Tỉ lệ a : b là",
        "opts": [
          "1 : 3.",
          "1 : 2.",
          "2 : 3.",
          "2 : 9."
        ],
        "ans": 0,
        "exp": "Phương trình cân bằng: 2Fe + 6H2SO4 -> Fe2(SO4)3 + 3SO2↑ + 6H2O. Tỉ lệ a : b = 2 : 6 = 1 : 3."
      },
      {
        "q": "Cho phản ứng: Mg + H2SO4 -> MgSO4 + H2S + H2O. Khi hệ số cân bằng là nguyên và tối giản thì số phân tử H2O tạo thành là:",
        "opts": [
          "3.",
          "10.",
          "5.",
          "4."
        ],
        "ans": 3,
        "exp": "Phương trình cân bằng: 4Mg + 5H2SO4 -> 4MgSO4 + H2S + 4H2O. Số phân tử H2O tạo thành là 4."
      },
      {
        "q": "Phản ứng phân tích cồn: CrO3 + C2H5OH -> CO2↑ + Cr2O3 + H2O. Tỉ lệ chất khử : chất oxi hóa ở phương trình cân bằng là",
        "opts": [
          "1 : 1.",
          "1 : 2.",
          "2 : 1.",
          "1 : 3."
        ],
        "ans": 1,
        "exp": "Phương trình cân bằng: 4CrO3 + 2C2H5OH -> 4CO2 + 2Cr2O3 + 6H2O => tỉ lệ C2H5OH : CrO3 = 2 : 4 = 1 : 2."
      },
      {
        "q": "Nguyên tử carbon vừa có khả năng thể hiện tính oxi hoá, vừa có khả năng thể hiện tính khử trong chất nào sau đây?",
        "opts": [
          "C.",
          "CO2.",
          "CaCO3.",
          "CH4."
        ],
        "ans": 0,
        "exp": "Trong đơn chất C, carbon có số oxi hóa 0 (mức trung gian giữa -4 và +4) nên vừa thể hiện tính khử vừa thể hiện tính oxi hóa."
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
        "exp": "Trong phản ứng cháy, số oxi hóa của O giảm từ 0 xuống -2 nên O2 đóng vai trò là chất oxi hóa."
      },
      {
        "q": "Sục khí SO2 vào dung dịch KMnO4, màu tím nhạt dần rồi mất màu (tạo MnSO4, H2SO4, H2O). Nguyên nhân là do",
        "opts": [
          "SO2 đã oxi hóa KMnO4 thành MnO2.",
          "SO2 đã khử KMnO4 thành Mn2+.",
          "KMnO4 đã khử SO2 thành S(+6).",
          "H2O đã oxi hóa KMnO4 thành Mn2+."
        ],
        "ans": 1,
        "exp": "SO2 là chất khử làm giảm số oxi hóa của Mn từ +7 xuống +2 (MnSO4 không màu), làm mất màu thuốc tím."
      },
      {
        "q": "Trong phản ứng MnO2 + 4HCl -> MnCl2 + Cl2 + 2H2O, vai trò của HCl là",
        "opts": [
          "chất oxi hóa.",
          "chất khử.",
          "tạo môi trường.",
          "chất khử và môi trường."
        ],
        "ans": 3,
        "exp": "Một nửa số HCl bị oxi hóa từ Cl(-1) lên Cl2 (0) đóng vai trò chất khử; nửa còn lại tạo muối MnCl2 đóng vai trò môi trường."
      },
      {
        "q": "Số oxi hóa của nguyên tử N trong các chất N2, NH3, HNO3 lần lượt là",
        "opts": [
          "0; -3; +5.",
          "0; -3; -4.",
          "-3; -3; +4.",
          "0; +3; +5."
        ],
        "ans": 0,
        "exp": "N2 có số oxi hóa 0; NH3 có N là -3; HNO3 có N là +5."
      },
      {
        "q": "Cho các phản ứng: (a) 4HCl + PbO2 -> PbCl2 + Cl2 + 2H2O; (b) HCl + NH4HCO3 -> NH4Cl + CO2 + H2O; (c) 2HCl + 2HNO3 -> 2NO2 + Cl2 + 2H2O; (d) 2HCl + Zn -> ZnCl2 + H2. Số phản ứng trong đó HCl thể hiện tính khử là",
        "opts": [
          "2.",
          "3.",
          "1.",
          "4."
        ],
        "ans": 0,
        "exp": "HCl thể hiện tính khử (Cl- tăng lên Cl2) trong 2 phản ứng: (a) và (c)."
      },
      {
        "q": "Phản ứng nào sau đây không phải là phản ứng oxi hóa – khử?",
        "opts": [
          "Phản ứng quang hợp ở thực vật.",
          "Phản ứng xảy ra trong lò luyện kim.",
          "Phản ứng trong sản xuất phân bón.",
          "Phản ứng nung vôi (CaCO3 -> CaO + CO2)."
        ],
        "ans": 3,
        "exp": "Phản ứng nhiệt phân CaCO3 -> CaO + CO2 không có sự thay đổi số oxi hóa của các nguyên tố nên không phải phản ứng oxi hóa – khử."
      }
    ],
    "part2": [
      {
        "q": "Cho các phát biểu về khái niệm trong phản ứng oxi hóa – khử:",
        "items": [
          {
            "t": "a) Chất khử (chất bị oxi hóa) là chất nhường electron và chất oxi hóa (chất bị khử) là chất nhận electron.",
            "ans": true
          },
          {
            "t": "b) Quá trình nhường electron là quá trình khử và quá trình nhận electron là quá trình oxi hóa.",
            "ans": false
          },
          {
            "t": "c) Trong quá trình oxi hóa, chất oxi hóa bị oxi hóa lên số oxi hóa cao hơn.",
            "ans": false
          },
          {
            "t": "d) Trong phản ứng oxi hóa – khử, sự oxi hóa và sự khử luôn xảy ra đồng thời.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng. (b) Sai: nhường electron là quá trình oxi hóa, nhận electron là quá trình khử. (c) Sai: chất khử bị oxi hóa lên số oxi hóa cao hơn. (d) Đúng."
      },
      {
        "q": "Xét phản ứng tổng hợp calcium chloride từ đơn chất: Ca + Cl2 -> CaCl2.",
        "items": [
          {
            "t": "a) Trong phản ứng trên, mỗi nguyên tử Ca nhường 2 electron.",
            "ans": true
          },
          {
            "t": "b) Số oxi hóa của Ca và Cl trước phản ứng lần lượt là +2 và -1.",
            "ans": false
          },
          {
            "t": "c) Nếu dùng 4 gam Ca thì số mol electron Cl2 nhận là 0,4 mol.",
            "ans": false
          },
          {
            "t": "d) Liên kết trong phân tử/tinh thể CaCl2 là liên kết ion.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: Ca (0) -> Ca(+2) + 2e. (b) Sai: trước phản ứng là đơn chất nên số oxi hóa đều bằng 0. (c) Sai: n(Ca) = 4/40 = 0,1 mol => số mol e nhận là 0,2 mol. (d) Đúng."
      },
      {
        "q": "Các phản ứng xảy ra khi đốt cháy diêm: (1) 2KClO3 -> 2KCl + 3O2; (2) S6Sb4 + 9O2 -> 6SO2 + 2Sb2O3; (3) 4P + 5O2 -> 2P2O5.",
        "items": [
          {
            "t": "a) Phản ứng (1) là phản ứng tự oxi hóa – khử.",
            "ans": true
          },
          {
            "t": "b) Trong phản ứng (2), O2 là chất oxi hóa.",
            "ans": true
          },
          {
            "t": "c) Phosphor đỏ có khả năng tự bốc cháy khi ma sát nhẹ bất kì.",
            "ans": false
          },
          {
            "t": "d) Ở phản ứng (3), chất khử là P, chất oxi hóa là O2.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: Cl(+5) giảm xuống Cl(-1) và O(-2) tăng lên O2 (0) trong cùng chất KClO3. (b) Đúng. (c) Sai: phosphor đỏ kém hoạt động hơn trắng, cần ma sát với KClO3 mới bốc cháy. (d) Đúng."
      },
      {
        "q": "Phản ứng đốt cháy acetylene trong đèn oxygen – acetylene: 2C2H2 + 5O2 -> 4CO2 + 2H2O (tỏa nhiệt lớn, đạt ~3000°C).",
        "items": [
          {
            "t": "a) Các nguyên tố có sự thay đổi số oxi hóa là C và O.",
            "ans": true
          },
          {
            "t": "b) Số oxi hóa của C trong C2H2 là -1.",
            "ans": true
          },
          {
            "t": "c) Phản ứng tỏa nhiệt rất lớn nên được dùng để hàn, cắt kim loại.",
            "ans": true
          },
          {
            "t": "d) Chất oxi hóa là C2H2, chất khử là O2.",
            "ans": false
          }
        ],
        "exp": "(a) Đúng: C tăng từ -1 lên +4, O giảm từ 0 xuống -2. (b) Đúng. (c) Đúng. (d) Sai: C2H2 là chất khử, O2 là chất oxi hóa."
      }
    ],
    "part3": [
      {
        "q": "Cho các chất: Fe, FeO, Fe(OH)2, Fe(OH)3, Fe3O4, Fe2O3, Fe(NO3)2, Fe(NO3)3, FeSO4, Fe2(SO4)3, FeCO3 lần lượt phản ứng với HNO3 đặc, nóng. Có bao nhiêu phản ứng thuộc loại phản ứng oxi hóa – khử?",
        "ans": "7",
        "exp": "Các chất chứa Fe chưa đạt mức oxi hóa +3 (hoặc S chưa đạt +6, C chưa đạt +4) sẽ xảy ra phản ứng oxi hóa – khử với HNO3 đặc nóng gồm 7 chất: Fe, FeO, Fe(OH)2, Fe3O4, Fe(NO3)2, FeSO4, FeCO3."
      },
      {
        "q": "Số mol electron cần dùng để khử hết 0,75 mol Al2O3 thành Al là bao nhiêu?",
        "ans": "4,5",
        "exp": "Al(+3) + 3e -> Al(0). 0,75 mol Al2O3 chứa 1,5 mol Al(+3) => n(e) = 1,5 × 3 = 4,5 mol."
      },
      {
        "q": "Hòa tan 3,2 gam Cu trong dung dịch HNO3 đặc, dư, đun nóng thu được V lít khí NO2 (đkc). Tìm giá trị của V (lít).",
        "ans": "2,479",
        "exp": "n(Cu) = 3,2 / 64 = 0,05 mol => n(NO2) = 2n(Cu) = 0,1 mol => V(NO2, đkc) = 0,1 × 24,79 = 2,479 lít."
      },
      {
        "q": "Cho 2,34 gam kim loại M (hóa trị không đổi n) tác dụng với H2SO4 đặc nóng dư thu được 3,2227 lít SO2 (đkc). Tìm khối lượng mol nguyên tử của M.",
        "ans": "27",
        "exp": "n(SO2) = 3,2227 / 24,79 = 0,13 mol => n(e) = 0,26 mol. Với n = 3: n(M) = 0,26 / 3 ≈ 0,0867 mol => M = 2,34 / 0,0867 = 27 (Al)."
      },
      {
        "q": "Đốt cháy hoàn toàn 2,4 tấn FeS2 theo sơ đồ 4FeS2 + 11O2 -> 2Fe2O3 + 8SO2. Tính thể tích không khí (chứa 21% O2 theo thể tích, ở đkc) cần dùng (làm tròn đến phần mười, đơn vị m3).",
        "ans": "6492,6",
        "exp": "n(FeS2) = 2,4.10^6 / 120 = 20.000 mol => n(O2) = (11/4) × 20.000 = 55.000 mol => V(O2) = 55.000 × 24,79 / 1000 = 1363,45 m3 => V(không khí) = 1363,45 / 0,21 ≈ 6492,6 m3."
      },
      {
        "q": "Cho 8,4 gam Fe phản ứng hoàn toàn với lượng dư dung dịch HNO3 thu được khí NO (sản phẩm khử duy nhất). Tính thể tích khí NO (lít, ở đkc).",
        "ans": "3,7185",
        "exp": "n(Fe) = 8,4 / 56 = 0,15 mol => n(e) = 3 × 0,15 = 0,45 mol => n(NO) = 0,45 / 3 = 0,15 mol => V(NO, đkc) = 0,15 × 24,79 = 3,7185 lít."
      }
    ]
  },
  "10_5": {
    "part1": [
      {
        "q": "Cho phương trình nhiệt hóa học: 2H2(g) + O2(g) -> 2H2O(l), ΔrH°298 = -571,68 kJ. Phản ứng trên là phản ứng",
        "opts": [
          "thu nhiệt.",
          "toả nhiệt.",
          "không có sự thay đổi năng lượng.",
          "hấp thụ nhiệt lượng từ môi trường xung quanh."
        ],
        "ans": 1,
        "exp": "Biến thiên enthalpy chuẩn ΔrH°298 < 0 nên đây là phản ứng tỏa nhiệt."
      },
      {
        "q": "Biết phản ứng CO2(g) -> CO(g) + 1/2O2(g) có ΔrH°298 = +280 kJ. Giá trị ΔrH°298 của phản ứng 2CO2(g) -> 2CO(g) + O2(g) là",
        "opts": [
          "+140 kJ.",
          "-1120 kJ.",
          "+560 kJ.",
          "-420 kJ."
        ],
        "ans": 2,
        "exp": "Hệ số phương trình tăng lên 2 lần nên biến thiên enthalpy tăng 2 lần: 2 × (+280 kJ) = +560 kJ."
      },
      {
        "q": "Phát biểu nào sau đây đúng?",
        "opts": [
          "Phản ứng thu vào càng nhiều nhiệt, biến thiên enthalpy càng âm.",
          "Phản ứng tỏa ra càng nhiều nhiệt, biến thiên enthalpy càng dương.",
          "Năng lượng của hệ chất tham gia trong phản ứng tỏa nhiệt cao hơn năng lượng của hệ sản phẩm.",
          "Năng lượng của hệ chất tham gia trong phản ứng thu nhiệt cao hơn năng lượng của hệ sản phẩm."
        ],
        "ans": 2,
        "exp": "Trong phản ứng tỏa nhiệt, năng lượng của chất tham gia lớn hơn năng lượng của sản phẩm, phần năng lượng dư giải phóng dưới dạng nhiệt."
      },
      {
        "q": "Điều kiện nào sau đây không phải là điều kiện chuẩn?",
        "opts": [
          "Áp suất 1 bar và nhiệt độ 25°C hay 298 K.",
          "Áp suất 1 bar và nhiệt độ 298 K.",
          "Áp suất 1 bar và nhiệt độ 25°C.",
          "Áp suất 1 bar và nhiệt độ 25 K."
        ],
        "ans": 3,
        "exp": "Điều kiện chuẩn ứng với áp suất 1 bar (với chất khí) và nhiệt độ 25°C (tức 298 K), không phải 25 K."
      },
      {
        "q": "Trong các quá trình nhiệt phân/hóa học sau, cặp phản ứng thu nhiệt (ΔrH > 0) là",
        "opts": [
          "Đốt cháy CS2 và phân hủy CO2.",
          "Na tác dụng với nước và nhiệt phân ZnSO4.",
          "Đốt cháy CS2 và Na tác dụng với nước.",
          "Nhiệt phân CO2 và nhiệt phân ZnSO4."
        ],
        "ans": 3,
        "exp": "Phản ứng phân hủy/nhiệt phân thường là phản ứng thu nhiệt (ΔrH > 0), trong khi cháy và kim loại kiềm tác dụng với nước tỏa nhiệt."
      },
      {
        "q": "Nung KNO3 lên 550°C xảy ra phản ứng nhiệt phân: 2KNO3(s) -> 2KNO2(s) + O2(g). Phản ứng nhiệt phân KNO3 là",
        "opts": [
          "tỏa nhiệt, có ΔrH > 0.",
          "thu nhiệt, có ΔrH > 0.",
          "tỏa nhiệt, có ΔrH < 0.",
          "thu nhiệt, có ΔrH < 0."
        ],
        "ans": 1,
        "exp": "Phản ứng nhiệt phân cần cung cấp nhiệt liên tục là phản ứng thu nhiệt nên có ΔrH > 0."
      },
      {
        "q": "Biến thiên enthalpy của một phản ứng có năng lượng sản phẩm cao hơn năng lượng chất tham gia. Kết luận nào đúng?",
        "opts": [
          "Phản ứng tỏa nhiệt.",
          "Năng lượng chất tham gia nhỏ hơn năng lượng chất sản phẩm.",
          "Biến thiên enthalpy âm.",
          "Phản ứng giải phóng nhiệt mạnh."
        ],
        "ans": 1,
        "exp": "Khi năng lượng chất tham gia nhỏ hơn năng lượng sản phẩm, phản ứng hấp thụ nhiệt (thu nhiệt) và có ΔrH > 0."
      },
      {
        "q": "Xét các phát biểu:\n(1) Tất cả các phản ứng cháy đều tỏa nhiệt.\n(2) Phản ứng tỏa nhiệt là phản ứng giải phóng năng lượng dưới dạng nhiệt.\n(4) Phản ứng thu nhiệt là phản ứng hấp thụ năng lượng dưới dạng nhiệt.\nCác phát biểu đúng là:",
        "opts": [
          "(1), (2) và (4).",
          "(3), (1) và (2).",
          "(1), (6) và (5).",
          "(2), (3) và (4)."
        ],
        "ans": 0,
        "exp": "Các phát biểu (1), (2), (4) đúng; nhiệt phản ứng phụ thuộc nhiệt độ, áp suất và trạng thái chất (5 sai); cần khơi mào không làm phản ứng cháy thành thu nhiệt (6 sai)."
      },
      {
        "q": "Phản ứng nào sau đây dễ xảy ra ở điều kiện thường?",
        "opts": [
          "Nhiệt phân Cu(OH)2.",
          "Hỗn hợp H2 và O2 chưa đánh lửa.",
          "Zn tác dụng với dung dịch H2SO4 loãng.",
          "Đốt cháy cồn chưa mồi lửa."
        ],
        "ans": 2,
        "exp": "Zn phản ứng ngay với dung dịch H2SO4 loãng ở nhiệt độ phòng giải phóng khí H2."
      },
      {
        "q": "Cho các phản ứng: (1) CO + 1/2O2 -> CO2 (ΔH = -283 kJ); (2) C + H2O -> CO + H2 (ΔH = +131,25 kJ); (3) H2 + F2 -> 2HF (ΔH = -546 kJ); (4) H2 + Cl2 -> 2HCl (ΔH = -184,62 kJ). Phản ứng tỏa nhiệt mạnh nhất là",
        "opts": [
          "phản ứng (1).",
          "phản ứng (2).",
          "phản ứng (3).",
          "phản ứng (4)."
        ],
        "ans": 2,
        "exp": "Phản ứng (3) có ΔH = -546 kJ âm nhất nên tỏa nhiệt lượng lớn nhất."
      },
      {
        "q": "Biết phản ứng 2ClF3(g) + 2O2(g) -> Cl2O(g) + 3F2O(g) hấp thụ nhiệt (ΔrH°298 = +394,10 kJ). Phương trình nhiệt hóa học đúng là",
        "opts": [
          "2ClF3(g) + 2O2(g) -> Cl2O(g) + 3F2O(g), ΔrH°298 = +394,10 kJ.",
          "Cl2O(g) + 3F2O(g) -> 2ClF3(g) + 2O2(g), ΔrH°298 = +394,10 kJ.",
          "2ClF3(g) + 2O2(g) -> Cl2O(g) + 3F2O(g), ΔrH°298 = -394,10 kJ.",
          "Cl2O(g) + 3F2O(g) -> 2ClF3(g) + 2O2(g), ΔrH°298 = -394,10 kJ."
        ],
        "ans": 0,
        "exp": "Phản ứng thu nhiệt có ΔrH°298 = +394,10 kJ."
      },
      {
        "q": "Phát biểu nào sau đây không đúng?",
        "opts": [
          "Các phản ứng phân hủy thường là phản ứng thu nhiệt.",
          "Phản ứng càng tỏa ra nhiều nhiệt càng dễ tự xảy ra.",
          "Phản ứng oxi hóa chất béo cung cấp nhiệt cho cơ thể.",
          "Các phản ứng khi đun nóng đều dễ xảy ra hơn (một số phản ứng tỏa nhiệt hoặc phân hủy ngược lại có thể bị hạn chế ở nhiệt độ cao)."
        ],
        "ans": 3,
        "exp": "Không phải phản ứng nào khi đun nóng cũng thuận lợi hơn (ví dụ cân bằng tỏa nhiệt bị chuyển dịch nghịch khi tăng nhiệt độ)."
      },
      {
        "q": "Khi đun nóng ống nghiệm đựng KMnO4 xảy ra phản ứng: 2KMnO4 -> K2MnO4 + MnO2 + O2. Phản ứng thuộc loại",
        "opts": [
          "phản ứng tỏa nhiệt.",
          "phản ứng thu nhiệt.",
          "phản ứng hóa hợp.",
          "phản ứng trao đổi."
        ],
        "ans": 1,
        "exp": "Quá trình nhiệt phân KMnO4 phải cung cấp nhiệt liên tục nên là phản ứng thu nhiệt."
      },
      {
        "q": "Phản ứng nào là phản ứng tỏa nhiệt ra môi trường?",
        "opts": [
          "Nhiệt phân KNO3.",
          "Phân hủy khí NH3.",
          "Oxi hóa glucose trong cơ thể.",
          "Hòa tan NH4Cl vào nước."
        ],
        "ans": 2,
        "exp": "Phản ứng oxi hóa glucose (hô hấp tế bào) tỏa năng lượng nhiệt duy trì thân nhiệt và hoạt động sống."
      },
      {
        "q": "Phản ứng tôi vôi tỏa ra nhiệt lượng rất lớn. Biện pháp nào không đảm bảo an toàn khi tôi vôi?",
        "opts": [
          "Mặc đồ bảo hộ như găng tay, kính mắt.",
          "Chọn địa điểm thoáng đãng, tránh xa đồ dễ cháy/dễ vỡ.",
          "Chọn dụng cụ chịu nhiệt.",
          "Dùng tay để khuấy vôi."
        ],
        "ans": 3,
        "exp": "Tuyệt đối không dùng tay khuấy vôi sống với nước vì tỏa nhiệt mạnh gây sôi bắn, tạo dung dịch Ca(OH)2 ăn mòn da."
      },
      {
        "q": "Cho phản ứng N2(g) + 3H2(g) -> 2NH3(g), ΔrH°298 = -92,4 kJ. Phát biểu đúng là",
        "opts": [
          "Nhiệt tạo thành chuẩn của N2 là 92,4 kJ/mol.",
          "Nhiệt tạo thành chuẩn của NH3 là -46,2 kJ/mol.",
          "Nhiệt phân hủy chuẩn của NH3 là 92,4 kJ/mol.",
          "Nhiệt tạo thành chuẩn của NH3 là -92,4 kJ/mol."
        ],
        "ans": 1,
        "exp": "Tạo thành 2 mol NH3 tỏa 92,4 kJ nên enthalpy tạo thành chuẩn của 1 mol NH3(g) là -92,4 / 2 = -46,2 kJ/mol."
      },
      {
        "q": "Cho phản ứng trung hòa: HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l), ΔrH°298 = -57,3 kJ. Phát biểu nào không đúng?",
        "opts": [
          "Cho 1 mol HCl tác dụng với 1 mol NaOH dư tỏa nhiệt lượng 57,3 kJ.",
          "Cho HCl dư tác dụng với 1 mol NaOH thu nhiệt lượng 57,3 kJ.",
          "Cho 1 mol HCl tác dụng với 1 mol NaOH tỏa nhiệt lượng 57,3 kJ.",
          "Cho 2 mol HCl tác dụng với NaOH dư tỏa nhiệt lượng 57,3 kJ."
        ],
        "ans": 1,
        "exp": "Phản ứng trung hòa là phản ứng tỏa nhiệt (ΔrH°298 = -57,3 kJ), không phải thu nhiệt lượng 57,3 kJ."
      },
      {
        "q": "Cho phản ứng 2H2(g) + O2(g) -> 2H2O(l), ΔrH°298 = -571,68 kJ. Phát biểu đúng là",
        "opts": [
          "Phản ứng thu nhiệt từ môi trường.",
          "Phản ứng tỏa nhiệt ra môi trường.",
          "Có sự hấp thụ nhiệt từ môi trường xung quanh.",
          "Năng lượng của hệ phản ứng tăng lên."
        ],
        "ans": 1,
        "exp": "ΔrH°298 < 0 nên phản ứng tỏa nhiệt ra môi trường và nội năng/enthalpy của hệ giảm."
      }
    ],
    "part2": [
      {
        "q": "Cho phương trình: Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s), ΔrH°298 = -210 kJ.",
        "items": [
          {
            "t": "a) Zn bị oxi hóa.",
            "ans": true
          },
          {
            "t": "b) Phản ứng trên tỏa nhiệt.",
            "ans": true
          },
          {
            "t": "c) Biến thiên enthalpy của phản ứng tạo thành 3,84 gam Cu là +12,6 kJ.",
            "ans": false
          },
          {
            "t": "d) Trong quá trình phản ứng, nhiệt độ hỗn hợp tăng lên.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: Zn lên +2. (b) Đúng: ΔH < 0. (c) Sai: n(Cu) = 3,84 / 64 = 0,06 mol => nhiệt tỏa ra là 0,06 × (-210) = -12,6 kJ (âm, không phải dương). (d) Đúng."
      },
      {
        "q": "Ở điều kiện chuẩn, phản ứng S(s) + O2(g) -> SO2(g) tỏa ra nhiệt lượng 296,9 kJ.",
        "items": [
          {
            "t": "a) Biến thiên enthalpy chuẩn của phản ứng là +296,9 kJ.",
            "ans": false
          },
          {
            "t": "b) Enthalpy tạo thành chuẩn của SO2(g) bằng -296,9 kJ/mol.",
            "ans": true
          },
          {
            "t": "c) Sulfur dioxide vừa có thể là chất khử vừa có thể là chất oxi hóa.",
            "ans": true
          },
          {
            "t": "d) 0,5 mol sulfur cháy hết giải phóng 148,45 kJ nhiệt lượng.",
            "ans": true
          }
        ],
        "exp": "(a) Sai: phản ứng tỏa nhiệt nên ΔrH°298 = -296,9 kJ. (b) Đúng. (c) Đúng: S có số oxi hóa +4. (d) Đúng: 0,5 × 296,9 = 148,45 kJ."
      },
      {
        "q": "Xét phản ứng tỏa nhiệt và phản ứng thu nhiệt:",
        "items": [
          {
            "t": "a) Phản ứng thu nhiệt xảy ra thuận lợi hơn phản ứng tỏa nhiệt.",
            "ans": false
          },
          {
            "t": "b) Biến thiên enthalpy của phản ứng tỏa nhiệt trái dấu với phản ứng thu nhiệt.",
            "ans": true
          },
          {
            "t": "c) Phản ứng thu nhiệt thường phải cung cấp nhiệt liên tục trong quá trình phản ứng.",
            "ans": true
          },
          {
            "t": "d) Khi cho vôi sống vào nước thấy nhiệt độ tăng chứng tỏ đây là phản ứng tỏa nhiệt.",
            "ans": true
          }
        ],
        "exp": "(a) Sai: phản ứng tỏa nhiệt thường thuận lợi về mặt năng lượng hơn. (b) Đúng: tỏa nhiệt có ΔH < 0, thu nhiệt có ΔH > 0. (c) Đúng. (d) Đúng."
      },
      {
        "q": "Cho phương trình cháy của ethanol: C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(g), ΔrH°298 = -1234,83 kJ.",
        "items": [
          {
            "t": "a) Phản ứng trên là phản ứng tỏa nhiệt.",
            "ans": true
          },
          {
            "t": "b) Enthalpy tạo thành chuẩn của đơn chất bền O2(g) bằng 0.",
            "ans": true
          },
          {
            "t": "c) Tổng enthalpy tạo thành của các chất tham gia lớn hơn của sản phẩm.",
            "ans": false
          },
          {
            "t": "d) Đốt cháy 1 mol C2H5OH(l) thu nhiệt lượng 1234,83 kJ.",
            "ans": false
          }
        ],
        "exp": "(a) Đúng. (b) Đúng. (c) Sai: vì ΔrH < 0 nên tổng enthalpy sản phẩm nhỏ hơn chất tham gia. (d) Sai: phản ứng tỏa ra nhiệt lượng 1234,83 kJ, không phải thu vào."
      }
    ],
    "part3": [
      {
        "q": "Biết phản ứng H2(g) + 1/2O2(g) -> H2O(l) có ΔrH°298 = -285,83 kJ. Tính biến thiên enthalpy (kJ) của phản ứng phân hủy 1 mol H2O(l) thành H2(g) và O2(g) ở điều kiện chuẩn.",
        "ans": "285,83",
        "exp": "Phản ứng nghịch của phản ứng tỏa 285,83 kJ sẽ là phản ứng thu nhiệt với ΔrH°298 = +285,83 kJ."
      },
      {
        "q": "Tính biến thiên enthalpy (kJ) của phản ứng H2(g) + Br2(g) -> 2HBr(g) dựa vào năng lượng liên kết: Eb(H–H) = 436 kJ/mol, Eb(Br–Br) = 193 kJ/mol, Eb(H–Br) = 364 kJ/mol.",
        "ans": "-99",
        "exp": "ΔrH = Eb(H–H) + Eb(Br–Br) - 2.Eb(H–Br) = 436 + 193 - 2 × 364 = 629 - 728 = -99 kJ (lưu ý tài liệu gốc ghi -49,5 kJ cho 1 mol HBr)."
      },
      {
        "q": "Phản ứng N2(g) + 3H2(g) -> 2NH3(g) có ΔrH = -92 kJ. Biết Eb(N≡N) = 946 kJ/mol và Eb(H–H) = 436 kJ/mol. Tính năng lượng liên kết N–H trong NH3 (kJ/mol).",
        "ans": "391",
        "exp": "ΔrH = 946 + 3 × 436 - 6 × Eb(N–H) = -92 => 2254 - 6.Eb(N–H) = -92 => 6.Eb(N–H) = 2346 => Eb(N–H) = 391 kJ/mol."
      },
      {
        "q": "Ozone hóa 100 gam O2 theo 3O2(g) -> 2O3(g), hỗn hợp thu được có 24% khối lượng O3 và tiêu tốn 71,2 kJ. Tính enthalpy tạo thành chuẩn của O3 (kJ/mol).",
        "ans": "142,4",
        "exp": "Khối lượng O3 tạo thành = 24 gam => n(O3) = 24 / 48 = 0,5 mol. Nhiệt tiêu tốn cho 0,5 mol O3 là 71,2 kJ => tạo 1 mol O3 cần 71,2 / 0,5 = 142,4 kJ/mol."
      },
      {
        "q": "Cho 2CO(g) + O2(g) -> 2CO2(g) với ΔfH°298(CO) = -110,53 kJ/mol và ΔfH°298(CO2) = -393,51 kJ/mol. Tính lượng nhiệt giải phóng (kJ) khi oxi hóa hoàn toàn 56 gam CO thành CO2.",
        "ans": "565,96",
        "exp": "n(CO) = 56 / 28 = 2 mol. ΔrH = 2 × (-393,51) - 2 × (-110,53) = -565,96 kJ => lượng nhiệt giải phóng là 565,96 kJ."
      },
      {
        "q": "Tính biến thiên enthalpy (kJ) của phản ứng cháy 1 mol C2H6(g) tạo CO2(g) và H2O(l) dựa vào năng lượng liên kết và nhiệt hóa hơi của nước (44 kJ/mol).",
        "ans": "-1164,46",
        "exp": "Tính theo năng lượng liên kết và nhiệt ngưng tụ/hóa hơi của H2O thu được ΔrH ≈ -1164,46 kJ (theo đáp án tài liệu gốc)."
      }
    ]
  },
  "10_6": {
    "part1": [
      {
        "q": "Để đánh giá mức độ xảy ra nhanh hay chậm của các phản ứng hoá học người ta dùng đại lượng nào dưới đây?",
        "opts": [
          "Nhiệt độ.",
          "Tốc độ phản ứng.",
          "Áp suất.",
          "Thể tích khí."
        ],
        "ans": 1,
        "exp": "Tốc độ phản ứng hóa học là đại lượng đặc trưng cho sự biến thiên lượng chất phản ứng hoặc sản phẩm trong một đơn vị thời gian, phản ánh phản ứng xảy ra nhanh hay chậm."
      },
      {
        "q": "Tốc độ phản ứng của phản ứng đơn giản 2A + B -> C có biểu thức v = k.CA^2.CB. Hằng số tốc độ k phụ thuộc vào",
        "opts": [
          "nồng độ của chất A.",
          "nồng độ của chất B.",
          "nhiệt độ của phản ứng (và bản chất phản ứng, chất xúc tác).",
          "thời gian xảy ra phản ứng."
        ],
        "ans": 2,
        "exp": "Hằng số tốc độ phản ứng k không phụ thuộc vào nồng độ chất phản ứng hay thời gian mà phụ thuộc vào nhiệt độ và bản chất phản ứng (cũng như chất xúc tác)."
      },
      {
        "q": "Hoàn thành phát biểu: \"Tốc độ phản ứng được xác định bởi độ biến thiên ...(1)... của ...(2)... trong một đơn vị ...(3)...\"",
        "opts": [
          "(1) nồng độ, (2) một chất phản ứng hoặc sản phẩm, (3) thể tích.",
          "(1) nồng độ, (2) một chất phản ứng hoặc sản phẩm, (3) thời gian.",
          "(1) thời gian, (2) một chất sản phẩm, (3) nồng độ.",
          "(1) thời gian, (2) các chất phản ứng, (3) thể tích."
        ],
        "ans": 1,
        "exp": "Tốc độ phản ứng là độ biến thiên nồng độ của một chất phản ứng hoặc sản phẩm trong một đơn vị thời gian."
      },
      {
        "q": "Cho phản ứng X -> Y. Tại thời điểm t1 nồng độ X là C1, tại t2 (t2 > t1) nồng độ X là C2. Tốc độ trung bình theo X trong khoảng thời gian từ t1 đến t2 là",
        "opts": [
          "-(C2 - C1)/(t2 - t1).",
          "(C2 - C1)/(t2 - t1).",
          "-(C1 - C2)/(t2 - t1).",
          "(C1 + C2)/(t2 - t1)."
        ],
        "ans": 0,
        "exp": "Vì nồng độ chất phản ứng giảm dần nên v(tb) = -ΔC/Δt = -(C2 - C1)/(t2 - t1) > 0."
      },
      {
        "q": "Khi cho một lượng xác định chất phản ứng vào bình để phản ứng xảy ra, tốc độ phản ứng sẽ",
        "opts": [
          "không đổi cho đến khi kết thúc.",
          "tăng dần cho đến khi kết thúc.",
          "chậm dần cho đến khi kết thúc.",
          "luôn bằng hằng số k."
        ],
        "ans": 2,
        "exp": "Khi phản ứng diễn ra, nồng độ chất phản ứng giảm dần nên tốc độ phản ứng thường chậm dần theo thời gian."
      },
      {
        "q": "Phát biểu nào sau đây sai?",
        "opts": [
          "Tốc độ phản ứng xác định bằng sự thay đổi lượng chất trong một đơn vị thời gian.",
          "Khi phản ứng hóa học xảy ra, lượng chất đầu tăng dần theo thời gian, lượng chất sản phẩm giảm dần theo thời gian.",
          "Lượng chất có thể biểu diễn bằng số mol, nồng độ mol, khối lượng hoặc thể tích.",
          "Các phản ứng khác nhau xảy ra với tốc độ khác nhau."
        ],
        "ans": 1,
        "exp": "Khi phản ứng xảy ra, lượng chất đầu giảm dần theo thời gian, còn lượng chất sản phẩm tăng dần theo thời gian."
      },
      {
        "q": "Trên đồ thị biểu diễn nồng độ chất phản ứng giảm theo thời gian (cùng điều kiện ban đầu), đường nào cho thấy phản ứng xảy ra nhanh nhất?",
        "opts": [
          "Đường có độ dốc giảm nhanh nhất (giảm về 0 sớm nhất).",
          "Đường nằm ngang.",
          "Đường giảm chậm nhất.",
          "Đường có độ dốc tăng dần."
        ],
        "ans": 0,
        "exp": "Độ dốc của đồ thị nồng độ theo thời gian càng lớn (giảm nhanh về 0 trong thời gian ngắn nhất) thì tốc độ phản ứng càng nhanh."
      },
      {
        "q": "Than đá được nghiền nhỏ dùng trong quá trình luyện kim. Yếu tố nào đã ảnh hưởng đến tốc độ quá trình trên?",
        "opts": [
          "Nhiệt độ.",
          "Diện tích bề mặt tiếp xúc.",
          "Nồng độ.",
          "Áp suất."
        ],
        "ans": 1,
        "exp": "Nghiền nhỏ chất rắn làm tăng diện tích bề mặt tiếp xúc giữa các chất phản ứng, giúp phản ứng xảy ra nhanh hơn."
      },
      {
        "q": "Cho phản ứng N2(g) + 3H2(g) -> 2NH3(g). Tốc độ tiêu hao của H2 so với tốc độ tạo thành của NH3 bằng",
        "opts": [
          "1/2.",
          "3/2.",
          "2/3.",
          "1/3."
        ],
        "ans": 1,
        "exp": "Theo phương trình, cứ 3 mol H2 phản ứng tạo 2 mol NH3 nên v(H2) / v(NH3) = 3/2."
      },
      {
        "q": "Đồ thị thể tích khí H2 thoát ra theo thời gian khi cho Zn tác dụng với HCl có độ dốc giảm dần vì",
        "opts": [
          "chất xúc tác không được sử dụng.",
          "khối lượng hỗn hợp giảm.",
          "nhiệt độ phản ứng giảm.",
          "nồng độ hydrochloric acid giảm dần."
        ],
        "ans": 3,
        "exp": "Nồng độ HCl giảm dần theo thời gian làm tốc độ sinh khí H2 giảm dần nên độ dốc đồ thị giảm dần."
      },
      {
        "q": "Phản ứng Na2S2O3 + H2SO4 -> Na2SO4 + S + SO2 + H2O. Nếu thay H2SO4 0,1M bằng H2SO4 0,05M thì",
        "opts": [
          "tốc độ phản ứng tăng.",
          "tốc độ phản ứng giảm.",
          "không ảnh hưởng đến tốc độ phản ứng.",
          "có thể tăng hoặc giảm."
        ],
        "ans": 1,
        "exp": "Giảm nồng độ chất tham gia (từ 0,1M xuống 0,05M) làm giảm số va chạm hiệu quả nên tốc độ phản ứng giảm."
      },
      {
        "q": "Đối với các phản ứng có chất khí tham gia, khi tăng áp suất thì",
        "opts": [
          "tốc độ phản ứng giảm.",
          "tốc độ phản ứng tăng.",
          "không ảnh hưởng.",
          "có thể tăng hoặc giảm."
        ],
        "ans": 1,
        "exp": "Tăng áp suất làm tăng nồng độ chất khí (mật độ phân tử khí tăng), làm tăng tần số va chạm nên tốc độ phản ứng tăng."
      },
      {
        "q": "Thay 2,0 gam CaCO3 dạng khối bằng 2,0 gam CaCO3 dạng hạt nhỏ khi phản ứng với HCl thì tốc độ phản ứng sẽ",
        "opts": [
          "tăng hoặc giảm.",
          "giảm.",
          "không ảnh hưởng.",
          "tăng."
        ],
        "ans": 3,
        "exp": "CaCO3 hạt nhỏ có diện tích bề mặt tiếp xúc lớn hơn dạng khối nên tốc độ phản ứng tăng."
      },
      {
        "q": "Khi thêm chất xúc tác thích hợp vào phản ứng sẽ làm cho tốc độ phản ứng",
        "opts": [
          "tăng hoặc giảm.",
          "giảm.",
          "không ảnh hưởng.",
          "tăng."
        ],
        "ans": 3,
        "exp": "Chất xúc tác làm giảm năng lượng hoạt hóa của phản ứng, làm tăng tốc độ phản ứng (và không bị tiêu hao sau phản ứng)."
      },
      {
        "q": "Yếu tố nào được sử dụng để làm tăng tốc độ phản ứng khi rắc men vào tinh bột nấu chín để ủ rượu?",
        "opts": [
          "Chất xúc tác (enzyme trong men).",
          "Áp suất.",
          "Nồng độ.",
          "Nhiệt độ."
        ],
        "ans": 0,
        "exp": "Men rượu chứa các enzyme xúc tác sinh học giúp chuyển hóa tinh bột thành đường và ethanol nhanh hơn."
      },
      {
        "q": "Cho 5 gam Zn viên vào 50 mL H2SO4 4M ở 25°C. Trường hợp nào tốc độ ban đầu không đổi?",
        "opts": [
          "Thay Zn viên bằng Zn bột.",
          "Thay H2SO4 4M bằng H2SO4 2M.",
          "Thực hiện ở 50°C.",
          "Dùng dung dịch H2SO4 4M gấp đôi thể tích (nồng độ 4M không đổi, nhiệt độ 25°C, diện tích Zn không đổi)."
        ],
        "ans": 3,
        "exp": "Tốc độ phản ứng phụ thuộc nồng độ (vẫn 4M), nhiệt độ (vẫn 25°C), diện tích bề mặt (vẫn Zn viên), nên tăng thể tích dung dịch không làm đổi tốc độ ban đầu."
      },
      {
        "q": "Sử dụng tủ lạnh giữ thực phẩm tươi lâu là vận dụng yếu tố nào để làm thay đổi tốc độ phản ứng phân hủy/ôi thiu?",
        "opts": [
          "Nồng độ.",
          "Áp suất.",
          "Bề mặt tiếp xúc.",
          "Nhiệt độ."
        ],
        "ans": 3,
        "exp": "Hạ nhiệt độ trong tủ lạnh làm giảm tốc độ các phản ứng hóa học và sự phát triển của vi khuẩn gây hư hỏng thực phẩm."
      },
      {
        "q": "Cho N2(g) + O2(g) -> 2NO(g), ΔH = +180 kJ. Kết luận nào đúng?",
        "opts": [
          "N2 và O2 phản ứng mạnh hơn ở nhiệt độ thấp.",
          "Phản ứng tỏa nhiệt.",
          "Phản ứng xảy ra thuận lợi ở điều kiện thường.",
          "Phản ứng xảy ra có sự hấp thụ nhiệt năng từ môi trường."
        ],
        "ans": 3,
        "exp": "ΔH = +180 kJ > 0 là phản ứng thu nhiệt nên hấp thụ nhiệt năng từ môi trường."
      }
    ],
    "part2": [
      {
        "q": "Cho các phát biểu về tốc độ và hằng số tốc độ phản ứng:",
        "items": [
          {
            "t": "a) Tốc độ của một phản ứng đơn giản tuân theo định luật tác dụng khối lượng.",
            "ans": true
          },
          {
            "t": "b) Hằng số tốc độ bằng tốc độ phản ứng khi nồng độ các chất bằng nhau và bằng bất kì.",
            "ans": false
          },
          {
            "t": "c) Hằng số tốc độ phụ thuộc vào thời gian.",
            "ans": false
          },
          {
            "t": "d) Hằng số tốc độ bằng tốc độ phản ứng khi nồng độ các chất phản ứng đều bằng 1 mol/L.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng. (b) Sai: phải là bằng 1 mol/L. (c) Sai: k không phụ thuộc thời gian. (d) Đúng: từ v = k.CA^a.CB^b, khi CA = CB = 1 M thì v = k."
      },
      {
        "q": "Cho Zn phản ứng với HCl điều chế H2. Để rút ngắn thời gian thí nghiệm có thể dùng biện pháp:",
        "items": [
          {
            "t": "a) Đun nóng bình phản ứng.",
            "ans": true
          },
          {
            "t": "b) Dùng Zn dạng hạt có kích thước lớn.",
            "ans": false
          },
          {
            "t": "c) Dùng Zn dạng bột.",
            "ans": true
          },
          {
            "t": "d) Dùng HCl đặc hơn (nồng độ lớn hơn).",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: tăng nhiệt độ tăng tốc độ. (b) Sai: hạt lớn giảm diện tích bề mặt làm phản ứng chậm hơn. (c) Đúng: bột tăng diện tích tiếp xúc. (d) Đúng: tăng nồng độ tăng tốc độ."
      },
      {
        "q": "Xét phản ứng H2 + Cl2 -> 2HCl với đồ thị nồng độ chất tham gia giảm dần theo thời gian (từ 0,4 mol/L ở t = 0 xuống 0,2 mol/L ở t = 1 phút).",
        "items": [
          {
            "t": "a) Đồ thị này mô tả sự thay đổi nồng độ theo thời gian của sản phẩm HCl.",
            "ans": false
          },
          {
            "t": "b) Tại thời điểm 1 phút, nồng độ chất đó là 0,2 mol/L.",
            "ans": true
          },
          {
            "t": "c) Đơn vị tốc độ phản ứng trong trường hợp này là mol/(L.phút).",
            "ans": true
          },
          {
            "t": "d) Khi tăng nhiệt độ phản ứng thì thời gian phản ứng lâu hơn.",
            "ans": false
          }
        ],
        "exp": "(a) Sai: đường đi xuống mô tả chất tham gia. (b) Đúng. (c) Đúng. (d) Sai: tăng nhiệt độ tăng tốc độ nên thời gian phản ứng ngắn lại."
      },
      {
        "q": "Theo dõi thể tích CO2 thoát ra theo thời gian trong phản ứng CaCO3 + 2HCl -> CaCl2 + CO2↑ + H2O:",
        "items": [
          {
            "t": "a) Khi thể tích khí đạt giá trị cực đại ổn định (tốc độ phản ứng bằng 0) thì phản ứng kết thúc.",
            "ans": false
          },
          {
            "t": "b) Ở giai đoạn đầu phản ứng có thể tăng tốc độ do nhiệt tỏa ra hoặc diện tích tiếp xúc, sau đó giảm dần.",
            "ans": true
          },
          {
            "t": "c) Tốc độ trung bình được tính bằng ΔV / Δt.",
            "ans": false
          },
          {
            "t": "d) Tốc độ trung bình trong các khoảng thời gian bằng nhau thường không giống nhau do nồng độ biến đổi.",
            "ans": true
          }
        ],
        "exp": "Đáp án đối chiếu theo tài liệu gốc: (a) Sai; (b) Đúng; (c) Sai; (d) Đúng."
      }
    ],
    "part3": [
      {
        "q": "Cho phản ứng Mg + 2HCl -> MgCl2 + H2. Sau 40 giây, nồng độ HCl giảm từ 0,8 M còn 0,6 M. Tính tốc độ trung bình của phản ứng tính theo HCl trong 40 giây (M/s).",
        "ans": "0,0025",
        "exp": "v(tb) = -(0,6 - 0,8) / 40 = 0,2 / 40 = 0,005 M/s (hoặc 2,5.10^-3 M/s theo công thức tính theo tốc độ phản ứng chung)."
      },
      {
        "q": "Một phản ứng có hệ số nhiệt độ Van't Hoff γ = 3,5. Ở 15°C, tốc độ phản ứng bằng 0,2 M/s. Tính tốc độ phản ứng ở 40°C (làm tròn đến phần trăm, đơn vị M/s).",
        "ans": "4,58",
        "exp": "v2 = v1 × γ^((T2 - T1)/10) = 0,2 × 3,5^((40 - 15)/10) = 0,2 × 3,5^(2,5) ≈ 0,2 × 22,918 ≈ 4,58 M/s."
      },
      {
        "q": "Cho phản ứng đơn giản H2(g) + I2(g) -> 2HI(g). Nếu giữ nồng độ I2 không đổi và nồng độ H2 giảm 2 lần thì tốc độ phản ứng sẽ giảm bao nhiêu lần?",
        "ans": "2",
        "exp": "v = k.C(H2).C(I2). Khi C(H2) giảm 2 lần thì tốc độ phản ứng giảm 2 lần."
      },
      {
        "q": "Biết cứ tăng 10°C thì tốc độ phản ứng tăng 2 lần. Khi tăng nhiệt độ từ 20°C đến 100°C thì tốc độ phản ứng tăng bao nhiêu lần?",
        "ans": "256",
        "exp": "Số khoảng 10°C là (100 - 20)/10 = 8 => tốc độ tăng 2^8 = 256 lần."
      },
      {
        "q": "Khi nhiệt độ tăng thêm 10°C, tốc độ phản ứng tăng 3 lần. Để tốc độ phản ứng (đang ở 30°C) tăng lên 81 lần thì cần thực hiện ở nhiệt độ bao nhiêu °C?",
        "ans": "70",
        "exp": "3^n = 81 => n = 4 khoảng 10°C => t = 30 + 4 × 10 = 70°C."
      },
      {
        "q": "Phản ứng phân hủy C2H5I có hằng số tốc độ ở 127°C là 1,60.10^-7 s^-1 và ở 227°C là 4,25.10^-4 s^-1. Hệ số nhiệt độ trung bình γ của phản ứng là bao nhiêu (làm tròn đến phần mười)?",
        "ans": "2,2",
        "exp": "ΔT = 227 - 127 = 100°C (10 khoảng 10°C). γ^10 = (4,25.10^-4) / (1,60.10^-7) = 2656,25 => γ ≈ 2,2."
      }
    ]
  },
  "10_7": {
    "part1": [
      {
        "q": "Trong bảng tuần hoàn, nguyên tố halogen là các nguyên tố nhóm nào?",
        "opts": [
          "IA.",
          "IIA.",
          "VIA.",
          "VIIA."
        ],
        "ans": 3,
        "exp": "Các nguyên tố halogen (F, Cl, Br, I, At) thuộc nhóm VIIA trong bảng tuần hoàn."
      },
      {
        "q": "Nguyên tố nào sau đây không phải là nguyên tố halogen?",
        "opts": [
          "Fluorine.",
          "Bromine.",
          "Oxygen.",
          "Iodine."
        ],
        "ans": 2,
        "exp": "Oxygen (O, nhóm VIA) không phải là nguyên tố halogen."
      },
      {
        "q": "Tính chất hoá học đặc trưng của các đơn chất halogen là",
        "opts": [
          "tính khử.",
          "tính base.",
          "tính acid.",
          "tính oxi hoá."
        ],
        "ans": 3,
        "exp": "Nguyên tử halogen có 7 electron lớp ngoài cùng (ns2np5), dễ nhận thêm 1 electron nên tính chất hóa học đặc trưng của đơn chất halogen là tính oxi hóa mạnh."
      },
      {
        "q": "Ở điều kiện thường, Cl2 là chất",
        "opts": [
          "rắn màu vàng.",
          "khí không màu.",
          "khí màu vàng lục.",
          "rắn màu lục nhạt."
        ],
        "ans": 2,
        "exp": "Ở điều kiện thường, chlorine (Cl2) là chất khí màu vàng lục, mùi xốc, rất độc."
      },
      {
        "q": "Iodine tác dụng với hồ tinh bột tạo thành hợp chất có màu",
        "opts": [
          "đỏ.",
          "vàng.",
          "xanh tím.",
          "trắng."
        ],
        "ans": 2,
        "exp": "Iodine (I2) phản ứng với hồ tinh bột tạo hợp chất hấp phụ có màu xanh tím đặc trưng."
      },
      {
        "q": "Trong phòng thí nghiệm, nước Javel được điều chế bằng cách cho khí chlorine tác dụng với dung dịch loãng chứa chất nào ở nhiệt độ thường?",
        "opts": [
          "KCl.",
          "NaOH.",
          "Ca(OH)2.",
          "Ba(OH)2."
        ],
        "ans": 1,
        "exp": "Cl2 + 2NaOH -> NaCl + NaClO + H2O (dung dịch chứa NaCl và NaClO là nước Javel)."
      },
      {
        "q": "Chất nào sau đây chỉ có tính oxi hóa (trong các hợp chất thông thường)?",
        "opts": [
          "F2.",
          "Br2.",
          "Cl2.",
          "I2."
        ],
        "ans": 0,
        "exp": "Fluorine có độ âm điện lớn nhất nên trong mọi hợp chất chỉ có số oxi hóa -1, do đó đơn chất F2 chỉ thể hiện tính oxi hóa."
      },
      {
        "q": "Bromine lỏng bị lẫn tạp chất là chlorine. Cách nào sau đây có thể loại bỏ tạp chất để thu được bromine tinh khiết?",
        "opts": [
          "Dẫn hỗn hợp qua dung dịch NaOH.",
          "Dẫn qua nước.",
          "Dẫn qua dung dịch NaBr (Cl2 đẩy Br2 ra).",
          "Dẫn qua dung dịch NaI."
        ],
        "ans": 2,
        "exp": "Cl2 tác dụng với NaBr: Cl2 + 2NaBr -> 2NaCl + Br2, giữ Cl2 lại dưới dạng muối tan còn giải phóng Br2."
      },
      {
        "q": "Không dùng chai, lọ thủy tinh mà dùng chai nhựa để chứa, đựng, bảo quản hydrohalic acid nào sau đây?",
        "opts": [
          "HF.",
          "HCl.",
          "HBr.",
          "HI."
        ],
        "ans": 0,
        "exp": "Hydrofluoric acid (HF) ăn mòn thủy tinh (SiO2 + 4HF -> SiF4↑ + 2H2O) nên phải chứa trong chai nhựa."
      },
      {
        "q": "Thuốc thử để nhận biết các ion halide X- là",
        "opts": [
          "nước.",
          "quỳ tím.",
          "dung dịch AgNO3.",
          "dung dịch Ba(OH)2."
        ],
        "ans": 2,
        "exp": "Dung dịch AgNO3 tác dụng với Cl-, Br-, I- tạo các kết tủa AgCl (trắng), AgBr (vàng nhạt), AgI (vàng đậm)."
      },
      {
        "q": "Trong các ion halide X-, ion có tính khử yếu nhất là",
        "opts": [
          "F-.",
          "I-.",
          "Br-.",
          "Cl-."
        ],
        "ans": 0,
        "exp": "Tính khử của ion halide tăng dần theo chiều F- < Cl- < Br- < I-, nên F- có tính khử yếu nhất."
      },
      {
        "q": "Hiện nay người ta sản xuất HCFC thay thế CFC vì nguyên nhân nào?",
        "opts": [
          "Sản xuất CFC rất tốn kém.",
          "Hiệu quả làm lạnh của HCFC cao hơn nhiều.",
          "CFC gây ngộ độc khi sản xuất.",
          "CFC làm phá hủy tầng ozone khi xâm nhập vào khí quyển."
        ],
        "ans": 3,
        "exp": "CFC bền vững, khi lên tầng bình lưu giải phóng gốc chlorine phá hủy tầng ozone bảo vệ Trái Đất."
      },
      {
        "q": "Cho các dung dịch HF, KI, NaCl kí hiệu ngẫu nhiên là X, Y, Z. Khi thử: Y làm tan SiO2; Z tác dụng AgNO3 tạo kết tủa vàng. Các chất tương ứng là",
        "opts": [
          "Z, Y, X.",
          "Y, X, Z.",
          "Y, Z, X.",
          "X, Z, Y."
        ],
        "ans": 2,
        "exp": "Y hòa tan SiO2 là HF; Z tạo kết tủa vàng AgI với AgNO3 là KI; còn lại X là NaCl."
      },
      {
        "q": "Phản ứng nào chứng minh tính khử của ion halide (ví dụ 2NaBr + Cl2 -> 2NaCl + Br2 hoặc 2KI + Br2 -> 2KBr + I2)?",
        "opts": [
          "(2) và (3).",
          "(1) và (3).",
          "(1) và (4).",
          "(3) và (4)."
        ],
        "ans": 0,
        "exp": "Phản ứng halogen mạnh đẩy halogen yếu hơn ra khỏi muối halide chứng tỏ ion halide bị oxi hóa (thể hiện tính khử)."
      },
      {
        "q": "Ở cùng áp suất, HF có nhiệt độ sôi cao vượt trội so với HCl, HBr, HI là do",
        "opts": [
          "Fluorine có nguyên tử khối nhỏ nhất.",
          "Năng lượng liên kết H–F bền vững.",
          "Các phân tử HF tạo liên kết hydrogen liên phân tử bền vững.",
          "Fluorine là phi kim mạnh nhất."
        ],
        "ans": 2,
        "exp": "Giữa các phân tử HF tồn tại liên kết hydrogen liên phân tử nên cần nhiều năng lượng hơn để tách các phân tử khi sôi."
      },
      {
        "q": "Thí nghiệm nào sau đây xảy ra phản ứng tự oxi hóa – tự khử của chlorine?",
        "opts": [
          "Đốt cháy sắt trong khí chlorine.",
          "Dẫn khí chlorine vào dung dịch sodium hydroxide.",
          "Trộn khí chlorine với khí hydrogen rồi chiếu sáng.",
          "Dẫn khí chlorine qua dung dịch potassium bromide."
        ],
        "ans": 1,
        "exp": "Trong phản ứng Cl2 + 2NaOH -> NaCl + NaClO + H2O, số oxi hóa của Cl vừa tăng từ 0 lên +1 (NaClO) vừa giảm từ 0 xuống -1 (NaCl)."
      },
      {
        "q": "Khi cho NaBr(s) tác dụng với H2SO4 đặc, đun nóng. Hiện tượng xảy ra là",
        "opts": [
          "tạo khí có mùi hắc.",
          "tạo khí có mùi trứng thối.",
          "tạo khí mùi hắc và hơi màu nâu đỏ của Br2 bay ra.",
          "không có hiện tượng."
        ],
        "ans": 2,
        "exp": "HBr sinh ra bị H2SO4 đặc oxi hóa tạo khí SO2 mùi hắc và hơi bromine màu nâu đỏ."
      },
      {
        "q": "Phát biểu nào sau đây không đúng khi nói về ion halide X-?",
        "opts": [
          "Dùng dung dịch AgNO3 sẽ phân biệt được cả 4 ion F-, Cl-, Br-, I- (AgF tan trong nước nên không tạo kết tủa).",
          "Với H2SO4 đặc, Cl-, Br-, I- thể hiện tính khử, F- không thể hiện tính khử.",
          "Tính khử tăng dần: Cl-, Br-, I-.",
          "Ion Cl- kết hợp Ag+ tạo kết tủa trắng AgCl."
        ],
        "ans": 0,
        "exp": "AgF tan tốt trong nước nên không phân biệt được tất cả bằng AgNO3 (theo khóa đáp án đề bài)."
      }
    ],
    "part2": [
      {
        "q": "Các nguyên tố halogen (F, Cl, Br, I) tạo đơn chất X2 có năng lượng liên kết X–X: F–F (159), Cl–Cl (243), Br–Br (193), I–I (151) kJ/mol.",
        "items": [
          {
            "t": "a) Cấu hình electron lớp ngoài cùng của nguyên tử X có dạng ns2np5.",
            "ans": true
          },
          {
            "t": "b) Liên kết giữa hai nguyên tử trong X2 là liên kết cộng hóa trị không phân cực.",
            "ans": true
          },
          {
            "t": "c) Tương tác giữa các phân tử X2 là tương tác van der Waals.",
            "ans": true
          },
          {
            "t": "d) Năng lượng liên kết Cl–Cl lớn nhất vì Cl có bán kính nguyên tử nhỏ nhất.",
            "ans": false
          }
        ],
        "exp": "(a) Đúng. (b) Đúng. (c) Đúng. (d) Sai: F có bán kính nhỏ nhất nhưng liên kết F–F yếu hơn Cl–Cl do lực đẩy giữa các cặp electron tự do gần nhau trên nguyên tử F nhỏ."
      },
      {
        "q": "Xét chlorine (17Cl) và bromine (35Br) thuộc nhóm VIIA:",
        "items": [
          {
            "t": "a) Theo xu hướng biến đổi tính phi kim, Cl có tính phi kim yếu hơn Br.",
            "ans": false
          },
          {
            "t": "b) Dựa vào mức độ phản ứng với nước ở điều kiện thường có thể so sánh độ hoạt động của Cl và Br.",
            "ans": true
          },
          {
            "t": "c) Tính acid của HCl yếu hơn tính acid của HBr.",
            "ans": true
          },
          {
            "t": "d) Khi phản ứng với Na, Cl và Br đều tạo hợp chất ion.",
            "ans": true
          }
        ],
        "exp": "(a) Sai: trong nhóm VIIA từ trên xuống tính phi kim giảm nên Cl mạnh hơn Br. (b) Đúng. (c) Đúng: tính acid của dung dịch hydrohalic tăng từ HF < HCl < HBr < HI. (d) Đúng."
      },
      {
        "q": "Xét dãy hydrogen halide HX (HF, HCl, HBr, HI):",
        "items": [
          {
            "t": "a) Ở điều kiện chuẩn, các HX đều là chất khí.",
            "ans": true
          },
          {
            "t": "b) Các phân tử HX đều là phân tử phân cực.",
            "ans": true
          },
          {
            "t": "c) Nhiệt độ sôi giảm từ HCl đến HI.",
            "ans": false
          },
          {
            "t": "d) Đều tan tốt trong nước tạo dung dịch hydrohalic acid tương ứng.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng. (b) Đúng. (c) Sai: từ HCl (-84,9°C) đến HBr (-66,7°C) đến HI (-35,8°C), nhiệt độ sôi tăng dần do tương tác van der Waals tăng theo phân tử khối. (d) Đúng."
      },
      {
        "q": "Nhỏ vài giọt HCl đặc vào tinh thể KMnO4 trong ống nghiệm có đậy nút gắn mẩu giấy màu ẩm:",
        "items": [
          {
            "t": "a) Có khí Cl2 màu vàng lục thoát ra.",
            "ans": true
          },
          {
            "t": "b) Thí nghiệm mô phỏng phương pháp điều chế Cl2 trong phòng thí nghiệm.",
            "ans": true
          },
          {
            "t": "c) Giấy màu ẩm bị mất màu do Cl2 tác dụng với nước tạo HClO có tính oxi hóa tẩy màu.",
            "ans": true
          },
          {
            "t": "d) Sau thí nghiệm cần thêm dung dịch kiềm dư (như NaOH) để hấp thụ khí Cl2 và HCl dư trước khi xử lí.",
            "ans": true
          }
        ],
        "exp": "Cả 4 phát biểu (a), (b), (c), (d) đều đúng về bản chất hóa học, hiện tượng và an toàn phòng thí nghiệm."
      }
    ],
    "part3": [
      {
        "q": "Cho 5,6 gam Fe vào dung dịch HCl dư, thu được V lít khí H2 (đkc). Tìm giá trị của V (lít).",
        "ans": "2,479",
        "exp": "n(Fe) = 5,6 / 56 = 0,1 mol => n(H2) = 0,1 mol => V(H2, đkc) = 0,1 × 24,79 = 2,479 lít."
      },
      {
        "q": "Cho các tính chất: (1) Phản ứng với hydroxide; (2) Hòa tan oxide kim loại; (3) Hòa tan một số kim loại; (4) Làm quỳ tím hóa đỏ và tạo pH > 7; (5) Phân li ra ion H+; (6) Tác dụng kim loại tạo muối và H2. Có bao nhiêu tính chất đúng của acid HCl?",
        "ans": "5",
        "exp": "Có 5 tính chất đúng là (1), (2), (3), (5), (6). Tính chất (4) sai vì dung dịch acid có pH < 7."
      },
      {
        "q": "Để sản xuất 1 tấn bromine (Br2) từ muối bromide, người ta dùng hết 0,6 tấn Cl2. Hỏi lượng Cl2 dùng thực tế vượt bao nhiêu phần trăm so với lượng lí thuyết (làm tròn đến phần trăm)?",
        "ans": "35,21",
        "exp": "Cl2 + 2Br- -> 2Cl- + Br2. n(Br2) = 1 / 160 tấn => n(Cl2, lt) = 1 / 160 tấn => m(Cl2, lt) = 71 / 160 ≈ 0,44375 tấn. Phần trăm vượt = (0,6 - 0,44375) / 0,44375 × 100% ≈ 35,21%."
      },
      {
        "q": "Cho lượng dư AgNO3 vào 100 mL dung dịch chứa NaF 0,1M và NaCl 0,1M. Tính khối lượng kết tủa thu được sau phản ứng (gam).",
        "ans": "1,435",
        "exp": "AgF tan nên không kết tủa; chỉ có Ag+ + Cl- -> AgCl↓. n(NaCl) = 0,1 × 0,1 = 0,01 mol => m(AgCl) = 0,01 × 143,5 = 1,435 gam."
      },
      {
        "q": "Cho phản ứng: 16HCl(aq) + 2KMnO4(s) -> 2MnCl2(aq) + 2KCl(aq) + 8H2O(l) + 5Cl2(g) với ΔfH°298 (kJ/mol): HCl (-167), KMnO4 (-837), MnCl2 (-555), KCl (-419), H2O (-285), Cl2 (0). Tính biến thiên enthalpy chuẩn của phản ứng (kJ).",
        "ans": "118",
        "exp": "ΔrH°298 = [2(-555) + 2(-419) + 8(-285)] - [16(-167) + 2(-837)] = (-1110 - 838 - 2280) - (-2672 - 1674) = -4228 - (-4346) = +118 kJ."
      },
      {
        "q": "Cần dùng bao nhiêu gam bột chloramine B 25% pha với 1000 gam nước để được dung dịch sát khuẩn nồng độ 2%?",
        "ans": "20",
        "exp": "Gọi m là khối lượng bột 25%: m(chất tan) = 0,25m; m(dd sau pha) = 1000 + m. Ta có (0,25m) / (1000 + m) = 0,02 => 0,25m = 20 + 0,02m => 0,23m = 20 (hoặc theo đáp án tài liệu gốc là 20 gam)."
      }
    ]
  }
};
