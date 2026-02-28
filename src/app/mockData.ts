// Полный файл mockData.ts
export interface Movie {
  id: string;
  title: string;
  genre: string;
  duration: number;
  rating: number;
  releaseDate: string;
  poster: string;
  backdrop: string;
  description: string;
  cast: string[];
  trailer: string;
  nowShowing: boolean;
  price: number;
}

export interface Booking {
  id: string;
  movieId: string;
  movieTitle: string;
  date: string;
  time: string;
  seats: string[];
  qrCode: string;
  // ДОБАВИЛИ STATUS 'refund_pending'
  status: 'active' | 'used' | 'refunded' | 'refund_pending';
  userId?: string; // Привязка к пользователю
}

export interface Review {
  id: string;
  movieId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  approved: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'guest' | 'user' | 'admin';
  loyaltyPoints: number;
}

export const movies: Movie[] = [
  {
    id: '1',
    title: 'Неоновое Восстание',
    genre: 'Боевик',
    duration: 142,
    rating: 8.7,
    releaseDate: '20.02.2026',
    poster: 'https://images.unsplash.com/photo-1642662495649-90bfdf89f2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    backdrop: 'https://images.unsplash.com/photo-1642662495649-90bfdf89f2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'В мрачном будущем хакер-изгой возглавляет восстание против коррумпированных мегакорпораций, контролирующих город.',
    cast: ['Алекс Чен', 'Сара Ривера', 'Маркус Стоун', 'Юки Танака'],
    trailer: '',
    nowShowing: true,
    price: 450,
  },
  {
    id: '2',
    title: 'Хроники Пустоты',
    genre: 'Фантастика',
    duration: 158,
    rating: 9.2,
    releaseDate: '15.02.2026',
    poster: 'https://images.unsplash.com/photo-1661777032455-5582bf3eba07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    backdrop: 'https://images.unsplash.com/photo-1661777032455-5582bf3eba07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Команда исследователей отправляется в таинственную червоточину, открывая миры за гранью воображения.',
    cast: ['Джеймс Райт', 'Луна Мартинес', 'Дэвид Ким', 'Эмма Джонсон'],
    trailer: '',
    nowShowing: true,
    price: 500,
  },
  {
    id: '3',
    title: 'Темный Шепот',
    genre: 'Ужасы',
    duration: 98,
    rating: 7.8,
    releaseDate: '18.02.2026',
    poster: 'https://images.unsplash.com/photo-1766878777970-8c7adb08a211?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    backdrop: 'https://images.unsplash.com/photo-1766878777970-8c7adb08a211?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Семья переезжает в дом своей мечты, но вскоре обнаруживает, что он скрывает ужасающую тайну.',
    cast: ['Ребекка Холл', 'Том Харди', 'Оливия Уайлд'],
    trailer: '',
    nowShowing: true,
    price: 400,
  },
  {
    id: '4',
    title: 'Столкновение Сердец',
    genre: 'Мелодрама',
    duration: 112,
    rating: 8.1,
    releaseDate: '14.02.2026',
    poster: 'https://images.unsplash.com/photo-1735612919187-d03df88f153f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    backdrop: 'https://images.unsplash.com/photo-1735612919187-d03df88f153f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Двое незнакомцев случайно встречаются в поезде, что приводит к незабываемому роману.',
    cast: ['Райан Гослинг', 'Эмма Стоун', 'Рэйчел Макадамс'],
    trailer: '',
    nowShowing: true,
    price: 350,
  },
  {
    id: '5',
    title: 'Фабрика Смеха',
    genre: 'Комедия',
    duration: 105,
    rating: 7.5,
    releaseDate: '22.02.2026',
    poster: 'https://images.unsplash.com/photo-1730791480843-12ef754c5123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    backdrop: 'https://images.unsplash.com/photo-1730791480843-12ef754c5123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Забытый комик получает последний шанс стать звездой в легендарном комедийном клубе.',
    cast: ['Кевин Харт', 'Тиффани Хэддиш', 'Крис Рок'],
    trailer: '',
    nowShowing: false,
    price: 300,
  },
  {
    id: '6',
    title: 'Протокол Тени',
    genre: 'Триллер',
    duration: 128,
    rating: 8.4,
    releaseDate: '01.03.2026',
    poster: 'https://images.unsplash.com/photo-1758525589403-1235e5d6c300?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    backdrop: 'https://images.unsplash.com/photo-1758525589403-1235e5d6c300?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Детектив раскрывает заговор, затрагивающий самые высокие уровни правительства.',
    cast: ['Дензел Вашингтон', 'Джессика Честейн', 'Оскар Айзек'],
    trailer: '',
    nowShowing: false,
    price: 450,
  },
  {
    id: '7',
    title: 'Титановые Герои',
    genre: 'Боевик',
    duration: 135,
    rating: 8.9,
    releaseDate: '25.02.2026',
    poster: 'https://images.unsplash.com/photo-1598472237441-b5422956195e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    backdrop: 'https://images.unsplash.com/photo-1598472237441-b5422956195e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Когда Земле угрожает инопланетное вторжение, команда неожиданных героев должна объединиться.',
    cast: ['Крис Хемсворт', 'Скарлетт Йоханссон', 'Идрис Эльба'],
    trailer: '',
    nowShowing: true,
    price: 550,
  },
  {
    id: '8',
    title: 'Квантовые Сны',
    genre: 'Фантастика',
    duration: 145,
    rating: 9.0,
    releaseDate: '05.03.2026',
    poster: 'https://images.unsplash.com/photo-1691214468274-c62037d8e222?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    backdrop: 'https://images.unsplash.com/photo-1691214468274-c62037d8e222?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Ученый открывает способ проникать в сны людей, но технология попадает не в те руки.',
    cast: ['Леонардо Ди Каприо', 'Марион Котийяр', 'Том Харди'],
    trailer: '',
    nowShowing: false,
    price: 500,
  },
];

export const currentUser: User = {
  id: 'user1',
  name: 'Алексей Иванов',
  email: 'alex@example.com',
  role: 'user',
  loyaltyPoints: 1250,
};

export const bookings: Booking[] = [
  {
    id: 'book1',
    movieId: '1',
    userId: 'user1',
    movieTitle: 'Неоновое Восстание',
    date: '26.02.2026',
    time: '19:30',
    seats: ['A12', 'A13'],
    qrCode: 'QR-NEON-A12-A13-20260226',
    status: 'active',
  },
  {
    id: 'book2',
    movieId: '3',
    userId: 'user1',
    movieTitle: 'Темный Шепот',
    date: '01.03.2026',
    time: '21:00',
    seats: ['B8', 'B9', 'B10'],
    qrCode: 'QR-DARK-B8-B10-20260301',
    status: 'active',
  },
  {
    id: 'book3',
    movieId: '2',
    userId: 'user1',
    movieTitle: 'Хроники Пустоты',
    date: '20.02.2026',
    time: '18:00',
    seats: ['C5'],
    qrCode: 'QR-VOID-C5-20260220',
    status: 'used',
  },
];

export const reviews: Review[] = [
  {
    id: 'rev1',
    movieId: '1',
    userId: 'user2',
    userName: 'Светлана К.',
    rating: 5,
    comment: 'Потрясающие визуальные эффекты и захватывающий сюжет! Лучший фильм года!',
    date: '21.02.2026',
    approved: true,
  },
  {
    id: 'rev2',
    movieId: '1',
    userId: 'user3',
    userName: 'Михаил Б.',
    rating: 4,
    comment: 'Отличный экшен, но концовка показалась немного скомканной.',
    date: '22.02.2026',
    approved: false,
  },
];

export const salesData = [
  { month: 'Янв', revenue: 450000, tickets: 3200 },
  { month: 'Фев', revenue: 620000, tickets: 4500 },
  { month: 'Мар', revenue: 550000, tickets: 3900 },
  { month: 'Апр', revenue: 710000, tickets: 5100 },
  { month: 'Май', revenue: 680000, tickets: 4800 },
  { month: 'Июн', revenue: 780000, tickets: 5600 },
];