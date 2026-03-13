const products = [
  { id:1, name:"Men Cotton T-Shirt", price:40, image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300" },
  { id:2, name:"Women Summer Dress", price:65, image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300" },
  { id:3, name:"Kids Hoodie", price:35, image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300" },
  { id:4, name:"Men Denim Jacket", price:120, image:"https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=300" },
  { id:5, name:"Women Casual Top", price:50, image:"https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=300" },

  { id:6, name:"Men Formal Shirt", price:70, image:"https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=300" },
  { id:7, name:"Women Blazer", price:110, image:"https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=300" },
  { id:8, name:"Kids T-Shirt", price:30, image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300" },
  { id:9, name:"Men Cargo Pants", price:90, image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300" },
  { id:10, name:"Women Jacket", price:130, image:"https://images.unsplash.com/photo-1544441893-675973e31985?w=300" },

  { id:11, name:"Men Sports T-Shirt", price:45, image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300" },
  { id:12, name:"Women Hoodie", price:80, image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300" },
  { id:13, name:"Kids Shorts", price:25, image:"https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=300" },
  { id:14, name:"Men Sweater", price:95, image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=300" },
  { id:15, name:"Women Winter Coat", price:150, image:"https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=300" },

  { id:16, name:"Men Polo T-Shirt", price:60, image:"https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300" },
  { id:17, name:"Women Skirt", price:55, image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300" },
  { id:18, name:"Kids Jacket", price:70, image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300" },
  { id:19, name:"Men Jeans", price:100, image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300" },
  { id:20, name:"Women Shirt", price:65, image:"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=300" },

  { id:21, name:"Men Hoodie", price:85, image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300" },
  { id:22, name:"Women Sweater", price:75, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300" },
  { id:23, name:"Kids Joggers", price:40, image:"https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=300" },
  { id:24, name:"Men Casual Shirt", price:68, image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?w=300" },
  { id:25, name:"Women Top", price:48, image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300" },

  { id:26, name:"Men Winter Jacket", price:160, image:"https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=300" },
  { id:27, name:"Women Cardigan", price:72, image:"https://images.unsplash.com/photo-1520975916090-3105956dac38?w=300" },
  { id:28, name:"Kids Sweater", price:45, image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300" },
  { id:29, name:"Men Sports Jacket", price:140, image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300" },
  { id:30, name:"Women Fashion Coat", price:170, image:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300" },

  { id:31, name:"Men Slim Jeans", price:110, image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300" },
  { id:32, name:"Women Party Dress", price:150, image:"https://images.unsplash.com/photo-1503341733017-1901578f9f1e?w=300" },
  { id:33, name:"Kids Trousers", price:35, image:"https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=300" },
  { id:34, name:"Men Casual Jacket", price:135, image:"https://images.unsplash.com/photo-1542060748-10c28b62716f?w=300" },
  { id:35, name:"Women Casual Hoodie", price:80, image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300" },

  { id:36, name:"Men Sports Shorts", price:50, image:"https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=300" },
  { id:37, name:"Women Tank Top", price:42, image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300" },
  { id:38, name:"Kids Hoodie Jacket", price:60, image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300" },
  { id:39, name:"Men Black Shirt", price:75, image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?w=300" },
  { id:40, name:"Women Summer Top", price:47, image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300" },

  { id:41, name:"Men Running Jacket", price:125, image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300" },
  { id:42, name:"Women Casual Pants", price:90, image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300" },
  { id:43, name:"Kids Summer Shirt", price:28, image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300" },
  { id:44, name:"Men Grey Hoodie", price:85, image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300" },
  { id:45, name:"Women Denim Jacket", price:120, image:"https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=300" },

  { id:46, name:"Men Winter Coat", price:180, image:"https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=300" },
  { id:47, name:"Women Casual Dress", price:95, image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300" },
  { id:48, name:"Kids Winter Jacket", price:75, image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300" },
  { id:49, name:"Men Cotton Shirt", price:65, image:"https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=300" },
  { id:50, name:"Women Elegant Top", price:58, image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300" },
  // WOMEN PRODUCTS (51 - 150)

  { id:51, name:"Women Floral Summer Dress", price:85, image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300" },
  { id:52, name:"Women Casual Blouse", price:55, image:"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=300" },
  { id:53, name:"Women Denim Jeans", price:95, image:"https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=300" },
  { id:54, name:"Women Elegant Party Dress", price:140, image:"https://images.unsplash.com/photo-1503341733017-1901578f9f1e?w=300" },
  { id:55, name:"Women Black Jacket", price:120, image:"https://images.unsplash.com/photo-1544441893-675973e31985?w=300" },
  { id:56, name:"Women Hoodie Sweatshirt", price:80, image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300" },
  { id:57, name:"Women Cotton Kurti", price:60, image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=300" },
  { id:58, name:"Women Long Skirt", price:70, image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300" },
  { id:59, name:"Women Office Blazer", price:130, image:"https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=300" },
  { id:60, name:"Women Tank Top", price:40, image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300" },

  { id:61, name:"Women Casual Shirt", price:65, image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?w=300" },
  { id:62, name:"Women Sports Leggings", price:75, image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300" },
  { id:63, name:"Women Gym T-Shirt", price:45, image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300" },
  { id:64, name:"Women Winter Coat", price:170, image:"https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=300" },
  { id:65, name:"Women Casual Hoodie", price:85, image:"https://images.unsplash.com/photo-1520975922323-2c5c9c8e3f8f?w=300" },
  { id:66, name:"Women Crop Top", price:38, image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300" },
  { id:67, name:"Women Fashion Coat", price:180, image:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300" },
  { id:68, name:"Women Cardigan Sweater", price:78, image:"https://images.unsplash.com/photo-1520975916090-3105956dac38?w=300" },
  { id:69, name:"Women Denim Jacket", price:125, image:"https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=300" },
  { id:70, name:"Women Casual Pants", price:88, image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300" },

  { id:71, name:"Women Elegant Top", price:52, image:"https://images.unsplash.com/photo-1520975922323-2c5c9c8e3f8f?w=300" },
  { id:72, name:"Women Floral Skirt", price:65, image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300" },
  { id:73, name:"Women Party Gown", price:200, image:"https://images.unsplash.com/photo-1503341733017-1901578f9f1e?w=300" },
  { id:74, name:"Women Summer Top", price:48, image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300" },
  { id:75, name:"Women Casual T-Shirt", price:42, image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300" },
  { id:76, name:"Women Denim Shorts", price:58, image:"https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=300" },
  { id:77, name:"Women Jogger Pants", price:82, image:"https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=300" },
  { id:78, name:"Women Knit Sweater", price:92, image:"https://images.unsplash.com/photo-1520974735194-56b0cce2c77c?w=300" },
  { id:79, name:"Women Long Coat", price:185, image:"https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=300" },
  { id:80, name:"Women Fashion Blouse", price:62, image:"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=300" },

  // continue pattern...

  { id:81, name:"Women Casual Dress", price:95, image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300" },
  { id:82, name:"Women Elegant Blazer", price:135, image:"https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=300" },
  { id:83, name:"Women Cotton Top", price:46, image:"https://images.unsplash.com/photo-1520975922323-2c5c9c8e3f8f?w=300" },
  { id:84, name:"Women Winter Sweater", price:98, image:"https://images.unsplash.com/photo-1520974735194-56b0cce2c77c?w=300" },
  { id:85, name:"Women Fashion Jacket", price:128, image:"https://images.unsplash.com/photo-1544441893-675973e31985?w=300" },

  { id:86, name:"Women Party Top", price:59, image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300" },
  { id:87, name:"Women Office Shirt", price:68, image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?w=300" },
  { id:88, name:"Women Lounge Hoodie", price:88, image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300" },
  { id:89, name:"Women Casual Skirt", price:63, image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300" },
  { id:90, name:"Women Designer Dress", price:210, image:"https://images.unsplash.com/photo-1503341733017-1901578f9f1e?w=300" },

  { id:91, name:"Women Summer Blouse", price:54, image:"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=300" },
  { id:92, name:"Women Sports Jacket", price:120, image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300" },
  { id:93, name:"Women Casual Sweater", price:89, image:"https://images.unsplash.com/photo-1520974735194-56b0cce2c77c?w=300" },
  { id:94, name:"Women Cotton Dress", price:92, image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300" },
  { id:95, name:"Women Elegant Coat", price:195, image:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300" },

  { id:96, name:"Women Slim Jeans", price:105, image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300" },
  { id:97, name:"Women Fashion Top", price:49, image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300" },
  { id:98, name:"Women Winter Jacket", price:150, image:"https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=300" },
  { id:99, name:"Women Casual Blazer", price:118, image:"https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=300" },
  { id:100, name:"Women Party Dress", price:175, image:"https://images.unsplash.com/photo-1503341733017-1901578f9f1e?w=300" },

  { id:101, name:"Women Elegant Skirt", price:72, image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300" },
  { id:102, name:"Women Cotton T-Shirt", price:44, image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300" },
  { id:103, name:"Women Casual Jacket", price:132, image:"https://images.unsplash.com/photo-1544441893-675973e31985?w=300" },
  { id:104, name:"Women Fashion Sweater", price:96, image:"https://images.unsplash.com/photo-1520974735194-56b0cce2c77c?w=300" },
  { id:105, name:"Women Designer Top", price:66, image:"https://images.unsplash.com/photo-1520975922323-2c5c9c8e3f8f?w=300" }
];

export default products;