// data/richBizzySongsFormatted.ts

export interface RichBizzySong {
  id: number
  title: string
  type: string
  cover: string
  status: "Published"| "Draft" | "Unreleased"
  plays: string
  downloads: string
  duration: string
  releaseDate: string
  feature: string
}

export const songsData: RichBizzySong[] = [
  { id: 1, title: "Chidongo", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "18", downloads: "5", duration: "3:45", releaseDate: "20-01-10", feature: "Assign feature" },
  { id: 2, title: "Pambale", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "29", downloads: "24", duration: "4:01", releaseDate: "20-02-18", feature: "Eddie Lake" },
  { id: 3, title: "Umutima", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "10", downloads: "13", duration: "3:55", releaseDate: "20-03-25", feature: "Assign feature" },
  { id: 4, title: "Banandi", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "27", downloads: "23", duration: "4:22", releaseDate: "20-04-11", feature: "Jamik Tashpulatov" },
  { id: 5, title: "Chimwemwe", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "2", downloads: "16", duration: "3:37", releaseDate: "20-05-09", feature: "Assign feature" },
  { id: 6, title: "Nshiliko", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "20", downloads: "8", duration: "4:13", releaseDate: "20-06-14", feature: "Assign feature" },
  { id: 7, title: "Lesa Wamaka", type: "Gospel", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "19", downloads: "21", duration: "3:49", releaseDate: "20-07-20", feature: "Assign feature" },
  { id: 8, title: "Twalapita", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Unreleased", plays: "25", downloads: "26", duration: "3:58", releaseDate: "20-08-05", feature: "Assign feature" },
  { id: 9, title: "Umutima Wandi", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Unreleased", plays: "7", downloads: "23", duration: "4:05", releaseDate: "20-09-15", feature: "Assign feature" },
  { id: 10, title: "Balipila", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Unreleased", plays: "30", downloads: "28", duration: "3:50", releaseDate: "20-10-03", feature: "Assign feature" },
  { id: 11, title: "Dangote", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "50", downloads: "40", duration: "3:42", releaseDate: "20-11-12", feature: "Assign feature" },
  { id: 12, title: "Chitenge", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "15", downloads: "9", duration: "3:47", releaseDate: "20-12-05", feature: "Assign feature" },
  { id: 13, title: "Chibebe", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "35", downloads: "20", duration: "4:10", releaseDate: "21-01-20", feature: "Assign feature" },
  { id: 14, title: "Dance With Me", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "44", downloads: "32", duration: "3:56", releaseDate: "21-02-14", feature: "Assign feature" },
  { id: 15, title: "Good Woman", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "62", downloads: "51", duration: "4:02", releaseDate: "21-03-07", feature: "Assign feature" },
  { id: 16, title: "Mukati", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "13", downloads: "7", duration: "3:59", releaseDate: "21-04-01", feature: "Assign feature" },
  { id: 17, title: "Bwana Njombe", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "39", downloads: "27", duration: "3:45", releaseDate: "21-04-29", feature: "Assign feature" },
  { id: 18, title: "Bend Down", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "55", downloads: "44", duration: "3:54", releaseDate: "21-05-18", feature: "Assign feature" },
  { id: 19, title: "Whine Slow", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "28", downloads: "19", duration: "3:40", releaseDate: "21-06-09", feature: "Assign feature" },
  { id: 20, title: "Boss Lady", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "21", downloads: "12", duration: "4:01", releaseDate: "21-07-05", feature: "Assign feature" },
  { id: 21, title: "Don’t Go", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "36", downloads: "29", duration: "3:49", releaseDate: "21-08-03", feature: "Assign feature" },
  { id: 22, title: "Ndeloleshafye", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "48", downloads: "33", duration: "4:12", releaseDate: "21-08-29", feature: "Assign feature" },
  { id: 23, title: "Kamutengo", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "16", downloads: "10", duration: "3:44", releaseDate: "21-09-17", feature: "Assign feature" },
  { id: 24, title: "Chikondi", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "27", downloads: "22", duration: "3:59", releaseDate: "21-10-10", feature: "Assign feature" },
  { id: 25, title: "Pelepele", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "42", downloads: "30", duration: "3:41", releaseDate: "21-11-05", feature: "Assign feature" },
  { id: 26, title: "No Retreat", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "12", downloads: "8", duration: "4:09", releaseDate: "21-12-02", feature: "Assign feature" },
  { id: 27, title: "Paka Paka", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "25", downloads: "18", duration: "3:50", releaseDate: "22-01-12", feature: "Assign feature" },
  { id: 28, title: "Amina", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "38", downloads: "26", duration: "3:48", releaseDate: "22-02-01", feature: "Assign feature" },
  { id: 29, title: "Mukombe", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "41", downloads: "35", duration: "3:57", releaseDate: "22-02-27", feature: "Assign feature" },
  { id: 30, title: "Chishala", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "52", downloads: "39", duration: "3:42", releaseDate: "22-03-15", feature: "Assign feature" },
  { id: 31, title: "Ona Mana", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "19", downloads: "14", duration: "3:55", releaseDate: "22-04-08", feature: "Assign feature" },
  { id: 32, title: "Wine It Up", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Unreleased", plays: "34", downloads: "23", duration: "3:59", releaseDate: "22-05-01", feature: "Assign feature" },
  { id: 33, title: "Bum Short", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Unreleased", plays: "28", downloads: "17", duration: "3:51", releaseDate: "22-06-05", feature: "Assign feature" },
  { id: 34, title: "Ku Wire", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "45", downloads: "38", duration: "4:06", releaseDate: "22-07-02", feature: "Assign feature" },
  { id: 35, title: "Nakupenda", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "14", downloads: "9", duration: "3:40", releaseDate: "22-07-28", feature: "Assign feature" },
  { id: 36, title: "Nimweo", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "37", downloads: "25", duration: "3:47", releaseDate: "22-08-19", feature: "Assign feature" },
  { id: 37, title: "Tulebako", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "33", downloads: "22", duration: "3:54", releaseDate: "22-09-09", feature: "Assign feature" },
  { id: 38, title: "Njala", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "49", downloads: "34", duration: "3:46", releaseDate: "22-10-01", feature: "Assign feature" },
  { id: 39, title: "Akale", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "17", downloads: "11", duration: "3:59", releaseDate: "22-10-25", feature: "Assign feature" },
  { id: 40, title: "Nshilakinsha", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "40", downloads: "29", duration: "3:50", releaseDate: "22-11-17", feature: "Assign feature" },
  { id: 41, title: "Love Doctor", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "31", downloads: "21", duration: "3:56", releaseDate: "22-12-09", feature: "Assign feature" },
  { id: 42, title: "Ngoma", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "54", downloads: "43", duration: "3:42", releaseDate: "23-01-04", feature: "Assign feature" },
  { id: 43, title: "Ukutemwa", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "29", downloads: "18", duration: "3:48", releaseDate: "23-01-30", feature: "Assign feature" },
  { id: 44, title: "Mayo Wandi", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "46", downloads: "36", duration: "3:55", releaseDate: "23-02-21", feature: "Assign feature" },
  { id: 45, title: "Dancehall Queen", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "20", downloads: "12", duration: "4:01", releaseDate: "23-03-15", feature: "Assign feature" },
  { id: 46, title: "Shishita", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "43", downloads: "33", duration: "3:53", releaseDate: "23-04-09", feature: "Assign feature" },
  { id: 47, title: "Bwesha", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "38", downloads: "27", duration: "3:57", releaseDate: "23-04-29", feature: "Assign feature" },
  { id: 48, title: "Control", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "57", downloads: "45", duration: "3:47", releaseDate: "23-05-18", feature: "Assign feature" },
  { id: 49, title: "Tonight", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "36", downloads: "24", duration: "3:50", releaseDate: "23-06-10", feature: "Assign feature" },
  { id: 50, title: "Twalibila", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "48", downloads: "37", duration: "3:42", releaseDate: "23-07-03", feature: "Assign feature" },
  { id: 51, title: "Bana Zambia", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "15", downloads: "9", duration: "3:58", releaseDate: "23-07-28", feature: "Assign feature" },
  { id: 52, title: "Chikondi Forever", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "39", downloads: "28", duration: "3:54", releaseDate: "23-08-21", feature: "Assign feature" },
  { id: 53, title: "Nipaseko Chance", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "27", downloads: "16", duration: "3:47", releaseDate: "23-09-12", feature: "Assign feature" },
  { id: 54, title: "Nshili Single", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "33", downloads: "22", duration: "3:45", releaseDate: "23-10-04", feature: "Assign feature" },
  { id: 55, title: "My Woman", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "44", downloads: "32", duration: "3:51", releaseDate: "23-10-30", feature: "Assign feature" },
  { id: 56, title: "We Nae", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "40", downloads: "28", duration: "3:48", releaseDate: "23-11-19", feature: "Assign feature" },
  { id: 57, title: "Akantu", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "29", downloads: "19", duration: "3:50", releaseDate: "23-12-11", feature: "Assign feature" },
  { id: 58, title: "Together", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "52", downloads: "41", duration: "3:56", releaseDate: "24-01-05", feature: "Assign feature" },
  { id: 59, title: "Forever Yours", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "18", downloads: "12", duration: "3:59", releaseDate: "24-01-29", feature: "Assign feature" },
  { id: 60, title: "Akalila", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "35", downloads: "24", duration: "3:53", releaseDate: "24-02-22", feature: "Assign feature" },
  { id: 61, title: "Nkoloko", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "39", downloads: "26", duration: "3:47", releaseDate: "24-03-15", feature: "Assign feature" },
  { id: 62, title: "Umutima", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "48", downloads: "34", duration: "3:45", releaseDate: "24-04-06", feature: "Assign feature" },
  { id: 63, title: "Nshikwete", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "30", downloads: "20", duration: "3:44", releaseDate: "24-04-28", feature: "Assign feature" },
  { id: 64, title: "Nimpange", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Draft", plays: "22", downloads: "14", duration: "3:49", releaseDate: "24-05-19", feature: "Assign feature" },
  { id: 65, title: "Chilankalipa", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "37", downloads: "27", duration: "3:54", releaseDate: "24-06-10", feature: "Assign feature" },
  { id: 66, title: "Nkani", type: "Single", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "42", downloads: "30", duration: "3:52", releaseDate: "24-07-03", feature: "Assign feature" },
  { id: 67, title: "Umutima Wandi", type: "Album Track", cover: "/assets/images/bizzy02.jpg", status: "Published", plays: "34", downloads: "23", duration: "3:48", releaseDate: "24-07-27", feature: "Assign feature" },
]
