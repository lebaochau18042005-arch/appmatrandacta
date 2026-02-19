
export interface Unit {
    name: string;
}

export interface Chapter {
    name: string;
    units: Unit[];
}

export interface GradeCurriculum {
    grade: string;
    chapters: Chapter[];
}

export const curriculumData: GradeCurriculum[] = [
    {
        grade: "10",
        chapters: [
            {
                name: "Chương 1: Trái Đất",
                units: [
                    { name: "Bài 1: Hệ quả chuyển động của Trái Đất" },
                    { name: "Bài 2: Thạch quyển và địa hình" },
                    { name: "Bài 3: Khí quyển" },
                    { name: "Bài 4: Thủy quyển" }
                ]
            },
            {
                name: "Chương 2: Địa lý Dân cư",
                units: [
                    { name: "Bài 18: Dân số và phân bố dân cư" },
                    { name: "Bài 19: Cơ cấu dân số" }
                ]
            }
        ]
    },
    {
        grade: "11",
        chapters: [
            {
                name: "Khu vực Đông Nam Á",
                units: [
                    { name: "Bài 11: Vị trí địa lý và điều kiện tự nhiên ĐNA" },
                    { name: "Bài 12: Kinh tế Đông Nam Á" },
                    { name: "Bài 13: Hiệp hội các quốc gia ĐNA (ASEAN)" }
                ]
            },
            {
                name: "Một số nền kinh tế lớn",
                units: [
                    { name: "Bài 6: Hợp chủng quốc Hoa Kỳ" },
                    { name: "Bài 9: Liên bang Nga" },
                    { name: "Bài 10: Nhật Bản" },
                    { name: "Bài 11: Trung Quốc" }
                ]
            }
        ]
    },
    {
        grade: "12",
        chapters: [
            {
                name: "Địa lý Tự nhiên Việt Nam",
                units: [
                    { name: "Bài 2: Vị trí địa lý và phạm vi lãnh thổ" },
                    { name: "Bài 6: Đất nước nhiều đồi núi" },
                    { name: "Bài 8: Thiên nhiên chịu ảnh hưởng sâu sắc của biển" },
                    { name: "Bài 9: Thiên nhiên nhiệt đới ẩm gió mùa" }
                ]
            },
            {
                name: "Địa lý Dân cư",
                units: [
                    { name: "Bài 16: Đặc điểm dân số và phân bố dân cư nước ta" },
                    { name: "Bài 17: Lao động và việc làm" },
                    { name: "Bài 18: Đô thị hóa" }
                ]
            },
            {
                name: "Địa lý Kinh tế",
                units: [
                    { name: "Bài 20: Chuyển dịch cơ cấu kinh tế" },
                    { name: "Bài 21: Đặc điểm nền nông nghiệp nước ta" },
                    { name: "Bài 26: Cơ cấu ngành công nghiệp" },
                    { name: "Bài 30: Vấn đề phát triển ngành Giao thông vận tải và Thông tin liên lạc" }
                ]
            }
        ]
    }
];
