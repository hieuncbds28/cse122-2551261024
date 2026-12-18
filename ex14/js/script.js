// Bài 14 — Kết xuất lưới "6 kỳ quan" từ mảng dữ liệu JavaScript.

const WONDER_DATA = [
  {
    id: 1,
    name: "Vịnh Hạ Long",
    image: "images/1-vinh-ha-long.jpg",
    width: 340,
    height: 182,
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
  },
  {
    id: 2,
    name: "Hang Sơn Đoòng",
    image: "images/2-son-doong.jpg",
    width: 340,
    height: 182,
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
  },
  {
    id: 3,
    name: "Thác Bản Giốc",
    image: "images/3-thac-ban-gioc.jpg",
    width: 340,
    height: 182,
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
  },
  {
    id: 4,
    name: "Fansipan",
    image: "images/4-fansipan.jpg",
    width: 340,
    height: 182,
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
  },
  {
    id: 5,
    name: "Đồng bằng sông Cửu Long",
    image: "images/5-mekong.jpg",
    width: 340,
    height: 182,
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
  },
  {
    id: 6,
    name: "Động Phong Nha",
    image: "images/6-phong-nha.jpg",
    width: 340,
    height: 182,
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
  }
];

const createCard = (wonder) => {
  const card = document.createElement("article");
  card.className = "wonder-card";

  const image = document.createElement("img");
  image.className = "wonder-card__image";
  image.src = wonder.image;
  image.alt = wonder.name;
  image.width = wonder.width;
  image.height = wonder.height;
  image.loading = "lazy";
  card.appendChild(image);

  const body = document.createElement("div");
  body.className = "wonder-card__body";

  const title = document.createElement("h3");
  title.className = "wonder-card__title";
  title.textContent = `${wonder.id}. ${wonder.name}`;

  const text = document.createElement("p");
  text.className = "wonder-card__text";
  text.textContent = wonder.description;

  body.append(title, text);
  card.appendChild(body);
  return card;
};

const renderWonders = () => {
  const grid = document.getElementById("wonder-grid");
  if (!grid) {
    return;
  }

  grid.replaceChildren(...WONDER_DATA.map((wonder) => createCard(wonder)));
};

document.addEventListener("DOMContentLoaded", renderWonders);
