
import { Stem, Branch, AcupuncturePoint } from './types';

export const STEMS: Stem[] = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const BRANCHES: Branch[] = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

export const LING_GUI_STEM_MAP: Record<Stem, number> = {
  'Giáp': 10, 'Kỷ': 10, 'Ất': 9, 'Canh': 9, 'Đinh': 8, 'Nhâm': 8, 'Mậu': 7, 'Quý': 7, 'Bính': 7, 'Tân': 7
};

export const LING_GUI_BRANCH_MAP: Record<Branch, number> = {
  'Tý': 7, 'Ngọ': 9, 'Mão': 8, 'Dậu': 9, 'Dần': 8, 'Thân': 9, 'Sửu': 10, 'Mùi': 10, 'Thìn': 5, 'Tuất': 5, 'Tỵ': 7, 'Hợi': 4
};

export const LING_GUI_POINTS: Record<number, string> = {
  1: 'Thân Mạch (Khảm)',
  2: 'Chiếu Hải (Khôn)',
  3: 'Ngoại Quan (Chấn)',
  4: 'Túc Lâm Khấp (Tốn)',
  5: 'Chiếu Hải (Khôn)',
  6: 'Công Tôn (Càn)',
  7: 'Hậu Khê (Đoài)',
  8: 'Nội Quan (Cấn)',
  9: 'Liệt Khuyết (Ly)',
  0: 'Công Tôn (Càn)'
};

export const ZIWU_GOVERNING_MERIDIANS: Record<Stem, string> = {
  'Giáp': 'Đởm',
  'Ất': 'Can',
  'Bính': 'Tiểu Trường',
  'Đinh': 'Tâm',
  'Mậu': 'Vị',
  'Kỷ': 'Tỳ',
  'Canh': 'Đại Trường',
  'Tân': 'Phế',
  'Nhâm': 'Bàng Quang',
  'Quý': 'Thận'
};

export const ZIWU_OPENING_HOURS: Record<Stem, Branch> = {
  'Giáp': 'Tuất',
  'Bính': 'Tý',
  'Mậu': 'Dần',
  'Canh': 'Thìn',
  'Nhâm': 'Thân',
  'Ất': 'Dậu',
  'Đinh': 'Hợi',
  'Kỷ': 'Sửu',
  'Tân': 'Mão',
  'Quý': 'Mùi'
};

export const DU_POINTS_SEQUENCE = ['Tỉnh', 'Vinh', 'Du', 'Nguyên', 'Kinh', 'Hợp'];

export const MERIDIAN_POINTS: Record<string, AcupuncturePoint[]> = {
  'Phế': [
    { name: 'Thiếu Thương', meridian: 'Phế', type: 'Tỉnh', element: 'Mộc', location: 'Cạnh móng ngón cái', indication: 'Sốt cao, đau họng, ho gà, hôn mê do nhiệt.', contraindication: 'Thận trọng với người thiếu máu nặng.' },
    { name: 'Ngư Tế', meridian: 'Phế', type: 'Vinh', element: 'Hỏa', location: 'Giữa xương bàn tay 1', indication: 'Ho khan, sưng họng, sốt kèm khát nước, đau ngực.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Thái Uyên', meridian: 'Phế', type: 'Du', element: 'Thổ', location: 'Nếp gấp cổ tay, ngoài động mạch quay', indication: 'Hội của mạch. Ho hen, đau cổ tay, viêm phế quản mạn.', contraindication: 'Tránh đâm trúng động mạch quay.' },
    { name: 'Kinh Cừ', meridian: 'Phế', type: 'Kinh', element: 'Kim', location: 'Trên nếp gấp cổ tay 1 thốn', indication: 'Ho, suyễn, đau ngực, đau cổ tay.', contraindication: 'Cấm cứu (chỉ châm).' },
    { name: 'Xích Trạch', meridian: 'Phế', type: 'Hợp', element: 'Thủy', location: 'Nếp gấp khuỷu tay, phía ngoài gân cơ nhị đầu', indication: 'Ho ra máu, sốt cao, viêm họng, đau khuỷu tay.', contraindication: 'Tránh đâm vào tĩnh mạch khuỷu.' }
  ],
  'Đại Trường': [
    { name: 'Thương Dương', meridian: 'Đại Trường', type: 'Tỉnh', element: 'Kim', location: 'Cạnh móng ngón trỏ', indication: 'Đau răng, sưng họng, sốt cao không ra mồ hôi, ù tai.', contraindication: 'Thận trọng với người già yếu.' },
    { name: 'Nhị Gian', meridian: 'Đại Trường', type: 'Vinh', element: 'Thủy', location: 'Trước khớp bàn ngón 2', indication: 'Mắt đỏ sưng đau, đau họng, đau răng hàm dưới.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Tam Gian', meridian: 'Đại Trường', type: 'Du', element: 'Mộc', location: 'Sau khớp bàn ngón 2', indication: 'Đau răng, sưng mu bàn tay, đầy bụng, đi ngoài.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Dương Khê', meridian: 'Đại Trường', type: 'Kinh', element: 'Hỏa', location: 'Hõm lào giải phẫu', indication: 'Đau cổ tay, đau đầu, đỏ mắt, ù tai.', contraindication: 'Tránh đâm vào các mạch máu lộ rõ.' },
    { name: 'Khúc Trì', meridian: 'Đại Trường', type: 'Hợp', element: 'Thổ', location: 'Cuối nếp gấp khuỷu tay', indication: 'Sốt, cao huyết áp, bệnh ngoài da, đau liệt chi trên.', contraindication: 'Thận trọng với phụ nữ có thai (kích thích mạnh).' }
  ],
  'Vị': [
    { name: 'Lệ Đoài', meridian: 'Vị', type: 'Tỉnh', element: 'Kim', location: 'Cạnh móng ngón chân 2', indication: 'Sốt cao, ác mộng, đầy bụng, đau răng.', contraindication: 'Tránh đâm quá sâu.' },
    { name: 'Nội Đình', meridian: 'Vị', type: 'Vinh', element: 'Thủy', location: 'Kẽ ngón chân 2-3', indication: 'Đau răng hàm trên, đau dạ dày, liệt mặt, sốt không ra mồ hôi.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Hãm Cốc', meridian: 'Vị', type: 'Du', element: 'Mộc', location: 'Hõm giữa xương bàn chân 2-3', indication: 'Sưng mu bàn chân, đau mắt đỏ, đầy bụng.', contraindication: 'Thận trọng với người viêm tắc tĩnh mạch chi dưới.' },
    { name: 'Giải Khê', meridian: 'Vị', type: 'Kinh', element: 'Hỏa', location: 'Giữa nếp gấp cổ chân', indication: 'Đau khớp cổ chân, phù thũng, nhức đầu, táo bón.', contraindication: 'Tránh đâm vào động mạch mu chân.' },
    { name: 'Túc Tam Lý', meridian: 'Vị', type: 'Hợp', element: 'Thổ', location: 'Dưới gối 3 thốn, ngoài mào chày', indication: 'Bồi bổ nguyên khí, đau dạ dày, tiêu hóa kém, liệt chi dưới.', contraindication: 'Thận trọng với trẻ em dưới 7 tuổi (lạm dụng cứu).' }
  ],
  'Tỳ': [
    { name: 'Ẩn Bạch', meridian: 'Tỳ', type: 'Tỉnh', element: 'Mộc', location: 'Cạnh móng ngón chân cái', indication: 'Rong kinh, băng huyết, tiêu chảy mạn, ác mộng.', contraindication: 'Phụ nữ có thai cần thận trọng.' },
    { name: 'Đại Đô', meridian: 'Tỳ', type: 'Vinh', element: 'Hỏa', location: 'Trước khớp bàn ngón 1 chân', indication: 'Đầy hơi, đau bụng, táo bón, sốt không mồ hôi.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Thái Bạch', meridian: 'Tỳ', type: 'Du', element: 'Thổ', location: 'Sau khớp bàn ngón 1 chân', indication: 'Nguyên huyệt. Thân mình nặng nề, tiêu chảy, đầy bụng.', contraindication: 'Tránh đâm vào xương.' },
    { name: 'Thương Khâu', meridian: 'Tỳ', type: 'Kinh', element: 'Kim', location: 'Hõm trước dưới mắt cá trong', indication: 'Đầy bụng, cứng lưỡi, đau khớp cổ chân, tiêu chảy.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Âm Lăng Tuyền', meridian: 'Tỳ', type: 'Hợp', element: 'Thủy', location: 'Hõm dưới lồi cầu trong xương chày', indication: 'Tiểu khó, phù thũng, đau khớp gối, di tinh.', contraindication: 'Tránh đâm vào động mạch khoeo.' }
  ],
  'Tâm': [
    { name: 'Thiếu Xung', meridian: 'Tâm', type: 'Tỉnh', element: 'Mộc', location: 'Cạnh móng ngón út', indication: 'Hôn mê, đau vùng tim, hồi hộp, sốt cao.', contraindication: 'Không châm quá sâu.' },
    { name: 'Thiếu Phủ', meridian: 'Tâm', type: 'Vinh', element: 'Hỏa', location: 'Giữa xương bàn 4-5', indication: 'Đánh trống ngực, tiểu khó, ngứa bộ phận sinh dục.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Thần Môn', meridian: 'Tâm', type: 'Du', element: 'Thổ', location: 'Bờ ngoài gân cơ gấp cổ tay trụ', indication: 'Mất ngủ, hồi hộp, hay quên, điên cuồng.', contraindication: 'Tránh đâm vào gân cơ.' },
    { name: 'Linh Đạo', meridian: 'Tâm', type: 'Kinh', element: 'Kim', location: 'Trên cổ tay 1.5 thốn', indication: 'Mất tiếng đột ngột, đau vùng tim, co quắp khuỷu tay.', contraindication: 'Tránh đâm vào động mạch trụ.' },
    { name: 'Thiếu Hải', meridian: 'Tâm', type: 'Hợp', element: 'Thủy', location: 'Nếp gấp khuỷu tay', indication: 'Run tay, đau khuỷu, lao hạch, tâm thần phân liệt.', contraindication: 'Không có kiêng kỵ đặc biệt.' }
  ],
  'Tiểu Trường': [
    { name: 'Thiếu Trạch', meridian: 'Tiểu Trường', type: 'Tỉnh', element: 'Kim', location: 'Cạnh móng ngón út', indication: 'Tắc tia sữa, mắt đỏ, sốt cao, đau đầu.', contraindication: 'Thận trọng với người cơ địa chảy máu.' },
    { name: 'Tiền Cốc', meridian: 'Tiểu Trường', type: 'Vinh', element: 'Thủy', location: 'Trước khớp bàn ngón 5', indication: 'Sốt không ra mồ hôi, đau họng, ù tai, sưng má.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Hậu Khê', meridian: 'Tiểu Trường', type: 'Du', element: 'Mộc', location: 'Sau khớp bàn ngón 5', indication: 'Thông với mạch Đốc. Đau gáy, co giật, ra mồ hôi trộm.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Dương Cốc', meridian: 'Tiểu Trường', type: 'Kinh', element: 'Hỏa', location: 'Hõm cổ tay phía trụ', indication: 'Ù tai, đau hàm, sưng nướu, sốt.', contraindication: 'Tránh đâm vào sụn khớp.' },
    { name: 'Tiểu Hải', meridian: 'Tiểu Trường', type: 'Hợp', element: 'Thổ', location: 'Hõm khuỷu tay', indication: 'Đau khuỷu tay, tê tay, động kinh, đau vai gáy.', contraindication: 'Tránh kích thích quá mạnh vào dây thần kinh trụ.' }
  ],
  'Bàng Quang': [
    { name: 'Chí Âm', meridian: 'Bàng Quang', type: 'Tỉnh', element: 'Kim', location: 'Cạnh móng ngón chân út', indication: 'Điều chỉnh ngôi thai ngược, đau đầu, chảy máu cam.', contraindication: 'Cấm cứu cho phụ nữ có thai (trừ khi xoay ngôi thai).' },
    { name: 'Thông Cốc', meridian: 'Bàng Quang', type: 'Vinh', element: 'Thủy', location: 'Trước khớp bàn ngón 5 chân', indication: 'Đau đầu, chóng mặt, nôn mửa, cứng gáy.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Thúc Cốt', meridian: 'Bàng Quang', type: 'Du', element: 'Mộc', location: 'Sau khớp bàn ngón 5 chân', indication: 'Đau thắt lưng, đau đầu, chóng mặt, mắt đỏ.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Côn Lôn', meridian: 'Bàng Quang', type: 'Kinh', element: 'Hỏa', location: 'Giữa mắt cá ngoài và gân gót', indication: 'Đau thắt lưng, sưng gót chân, đẻ khó, đau đầu.', contraindication: 'Cấm châm cho phụ nữ có thai.' },
    { name: 'Ủy Trung', meridian: 'Bàng Quang', type: 'Hợp', element: 'Thổ', location: 'Chính giữa nếp gấp khoeo', indication: 'Hội của lưng. Đau thắt lưng, hạ sốt, đau chân.', contraindication: 'Cấm cứu (chỉ châm hoặc chích huyết).' }
  ],
  'Thận': [
    { name: 'Dũng Tuyền', meridian: 'Thận', type: 'Tỉnh', element: 'Mộc', location: 'Hõm gan bàn chân', indication: 'Mất ngủ, nhức đầu đỉnh, ngất, đau họng.', contraindication: 'Không dùng cho người bàn chân đang nhiễm trùng.' },
    { name: 'Nhiên Cốc', meridian: 'Thận', type: 'Vinh', element: 'Hỏa', location: 'Hõm dưới xương thuyền', indication: 'Đái tháo đường, kinh nguyệt không đều, di tinh.', contraindication: 'Tránh đâm vào mạch máu lớn vùng gan chân.' },
    { name: 'Thái Khê', meridian: 'Thận', type: 'Du', element: 'Thổ', location: 'Giữa mắt cá trong và gân gót', indication: 'Nguyên huyệt. Đau lưng, ù tai, hen suyễn, liệt dương.', contraindication: 'Tránh đâm trúng động mạch chày sau.' },
    { name: 'Phục Lưu', meridian: 'Thận', type: 'Kinh', element: 'Kim', location: 'Trên Thái Khê 2 thốn', indication: 'Phù thũng, mồ hôi trộm, tiêu chảy, liệt chân.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Âm Cốc', meridian: 'Thận', type: 'Hợp', element: 'Thủy', location: 'Bờ trong khoeo chân', indication: 'Tiểu khó, đau bụng dưới, băng lậu, liệt dương.', contraindication: 'Không có kiêng kỵ đặc biệt.' }
  ],
  'Tâm Bào': [
    { name: 'Trung Xung', meridian: 'Tâm Bào', type: 'Tỉnh', element: 'Mộc', location: 'Đầu ngón tay giữa', indication: 'Ngất, sốt cao, đau vùng tim, lưỡi cứng.', contraindication: 'Thận trọng với người già.' },
    { name: 'Lao Cung', meridian: 'Tâm Bào', type: 'Vinh', element: 'Hỏa', location: 'Giữa xương bàn 3-4', indication: 'Hôi miệng, loét miệng, ra mồ hôi tay, động kinh.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Đại Lăng', meridian: 'Tâm Bào', type: 'Du', element: 'Thổ', location: 'Chính giữa nếp gấp cổ tay', indication: 'Đau vùng tim, lo âu, nôn mửa, đau dạ dày.', contraindication: 'Tránh đâm vào dây thần kinh giữa.' },
    { name: 'Gian Sử', meridian: 'Tâm Bào', type: 'Kinh', element: 'Kim', location: 'Trên cổ tay 3 thốn', indication: 'Sốt rét, nôn mửa, tâm thần phân liệt, hồi hộp.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Khúc Trạch', meridian: 'Tâm Bào', type: 'Hợp', element: 'Thủy', location: 'Nếp gấp khuỷu tay', indication: 'Nôn mửa do nhiệt, tiêu chảy, đau ngực, run tay.', contraindication: 'Tránh đâm vào động mạch cánh tay.' }
  ],
  'Tam Tiêu': [
    { name: 'Quan Xung', meridian: 'Tam Tiêu', type: 'Tỉnh', element: 'Kim', location: 'Cạnh móng ngón áp út', indication: 'Đau họng, nhức đầu, lưỡi cứng, sốt cao.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Dịch Môn', meridian: 'Tam Tiêu', type: 'Vinh', element: 'Thủy', location: 'Kẽ ngón tay 4-5', indication: 'Mắt đỏ, điếc đột ngột, đau họng, sốt.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Trung Chữ', meridian: 'Tam Tiêu', type: 'Du', element: 'Mộc', location: 'Sau khớp bàn ngón 4-5', indication: 'Ù tai, đau vai gáy, nhức đầu, liệt chi trên.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Chi Câu', meridian: 'Tam Tiêu', type: 'Kinh', element: 'Hỏa', location: 'Trên cổ tay 3 thốn', indication: 'Táo bón, đau hông sườn, sốt không mồ hôi.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Thiên Tỉnh', meridian: 'Tam Tiêu', type: 'Hợp', element: 'Thổ', location: 'Trên mỏm khuỷu tay', indication: 'Đau khớp khuỷu, lao hạch, đau vai gáy, điếc.', contraindication: 'Không có kiêng kỵ đặc biệt.' }
  ],
  'Đởm': [
    { name: 'Túc Khiếu Âm', meridian: 'Đởm', type: 'Tỉnh', element: 'Kim', location: 'Cạnh móng ngón chân 4', indication: 'Đau nửa đầu, mắt đỏ, điếc, sưng họng.', contraindication: 'Phụ nữ có thai cần thận trọng.' },
    { name: 'Hiệp Khê', meridian: 'Đởm', type: 'Vinh', element: 'Thủy', location: 'Kẽ ngón chân 4-5', indication: 'Đau hông sườn, chóng mặt, ù tai, sưng má.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    // Fix: Added missing 'indication' and corrected 'location' for Túc Lâm Khấp on line 130.
    { name: 'Túc Lâm Khấp', meridian: 'Đởm', type: 'Du', element: 'Mộc', location: 'Hõm giữa xương bàn chân 4-5', indication: 'Thông với mạch Đới. Đau sườn, bệnh mắt, đau vú.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Khâu Khư', meridian: 'Đởm', type: 'Nguyên', element: 'Kim', location: 'Dưới mắt cá ngoài', indication: 'Nguyên huyệt. Đau sườn, sưng hạch nách, đau cổ chân.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Dương Phụ', meridian: 'Đởm', type: 'Kinh', element: 'Hỏa', location: 'Trên mắt cá ngoài 4 thốn', indication: 'Đau nửa đầu, lao hạch, đau khớp gối, liệt chân.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Dương Lăng Tuyền', meridian: 'Đởm', type: 'Hợp', element: 'Thổ', location: 'Dưới đầu xương mác', indication: 'Hội của cân. Co quắp, đau khớp gối, đắng miệng.', contraindication: 'Tránh đâm vào dây thần kinh mác chung.' }
  ],
  'Can': [
    { name: 'Đại Đôn', meridian: 'Can', type: 'Tỉnh', element: 'Mộc', location: 'Cạnh móng ngón chân cái', indication: 'Thoát vị, rong kinh, đái dầm, ngất.', contraindication: 'Phụ nữ có thai cần thận trọng.' },
    { name: 'Hành Gian', meridian: 'Can', type: 'Vinh', element: 'Hỏa', location: 'Kẽ ngón chân 1-2', indication: 'Mắt đỏ sưng đau, nhức đầu, động kinh, mất ngủ.', contraindication: 'Không có kiêng kỵ đặc biệt.' },
    { name: 'Thái Xung', meridian: 'Can', type: 'Du', element: 'Thổ', location: 'Sau khe ngón 1-2', indication: 'Nguyên huyệt. Cao huyết áp, chóng mặt, đau bụng.', contraindication: 'Tránh đâm vào động mạch mu chân.' },
    { name: 'Trung Phong', meridian: 'Can', type: 'Kinh', element: 'Kim', location: 'Trước mắt cá trong 1 thốn', indication: 'Tiểu khó, đau bụng dưới, di tinh, đau lưng.', contraindication: 'Tránh đâm vào gân cơ chày trước.' },
    { name: 'Khúc Tuyền', meridian: 'Can', type: 'Hợp', element: 'Thủy', location: 'Đầu nếp gấp khoeo trong', indication: 'Sa tử cung, ngứa bộ phận sinh dục, đau đầu gối.', contraindication: 'Không có kiêng kỵ đặc biệt.' }
  ],
};

export const ZIWU_NAP_GIAP: Record<Stem, Record<Branch, string>> = {
  'Giáp': { 'Tuất': 'Túc Khiếu Âm (Đởm)', 'Tý': 'Tiền Cốc (Tiểu Trường)', 'Dần': 'Hãm Cốc (Vị) + Khâu Khư', 'Thìn': 'Dương Khê (Đại Trường)', 'Ngọ': 'Ủy Trung (Bàng Quang)', 'Thân': 'Dịch Môn (Tam Tiêu)' } as any,
} as any;
