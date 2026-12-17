// Bài 14 — Kết xuất lưới "6 kỳ quan" từ mảng dữ liệu JavaScript.

const WONDER_DATA = [
  {
    id: 1,
    name: "Vịnh Hạ Long",
    location: "Quảng Ninh",
    image: "images/vinh-ha-long.png",
    width: 340,
    height: 182,
    description:
      "Gần 2.000 đảo đá vôi nổi trên mặt biển, đã được UNESCO công nhận là Di sản thiên nhiên thế giới."
  },
  {
    id: 2,
    name: "Hang Sơn Đoòng",
    location: "Quảng Bình",
    image: "images/son-doong.png",
    width: 340,
    height: 182,
    description:
      "Hang động tự nhiên lớn nhất thế giới, có hệ thống sông ngầm và hố sụt khổng lồ bên trong."
  },
  {
    id: 3,
    name: "Thác Bản Giốc",
    location: "Cao Bằng",
    image: "images/ban-gioc.png",
    width: 340,
    height: 182,
    description:
      "Thác nước đẹp nhất Việt Nam, gồm nhiều tầng thác trắng nối tiếp nhau sát biên giới."
  },
  {
    id: 4,
    name: "Fansipan",
    location: "Lào Cai",
    image: "images/fansipan.png",
    width: 340,
    height: 182,
    description:
      "Được gọi là “Mái nhà Đông Dương” với độ cao 3.147 m, đỉnh núi cao nhất bán đảo Đông Dương."
  },
  {
    id: 5,
    name: "Đồng bằng sông Cửu Long",
    location: "Miền Nam",
    image: "images/mekong-delta.png",
    width: 340,
    height: 182,
    description:
      "Vựa lúa lớn nhất cả nước, nổi tiếng với mạng lưới sông ngòi và các khu chợ nổi trên sông."
  },
  {
    id: 6,
    name: "Động Phong Nha",
    location: "Quảng Bình",
    image: "images/phong-nha.png",
    width: 340,
    height: 182,
    description:
      "Hệ thống hang động kỳ vĩ với sông ngầm chảy bên trong, là Di sản thiên nhiên thế giới."
  }
];

function createCard(wonder) {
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

  const meta = document.createElement("p");
  meta.className = "wonder-card__meta";
  meta.textContent = `Địa điểm: ${wonder.location}`;

  const text = document.createElement("p");
  text.className = "wonder-card__text";
  text.textContent = wonder.description;

  body.append(title, meta, text);
  card.appendChild(body);
  return card;
}

function renderWonders() {
  const grid = document.getElementById("wonder-grid");
  if (!grid) {
    return;
  }

  grid.replaceChildren(...WONDER_DATA.map(createCard));
}

document.addEventListener("DOMContentLoaded", renderWonders);
