# 🎨 NhungRose Art Gallery - Premium E-Commerce Platform

A sophisticated E-commerce solution for high-end 3D artwork, built with a focus on **Product Mindset**, **Scalable Architecture**, and **Optimized User Experience (UX)**. 

---

## 🚀 Technical Stack

* **Frontend:** ReactJS, Tailwind CSS, React Router DOM, Axios.
* **Editor:** Jodit Rich Text Editor (Customized for Admin CMS).
* **Backend:** Node.js, Express.js.
* **Database:** MySQL (Managed via Sequelize ORM).
* **Authentication:** JWT (JSON Web Tokens) for secure user/admin sessions.

---

## ✨ Key Features & Business Logic

### 🛡️ Smart Anti-Spam Review System
* Implemented a rigorous **2-layer verification** for product reviews.
* **Business Logic:** Users can only leave a review if they have a confirmed order (status: "Completed") containing the specific item.
* **Spam Protection:** Restricts each user to exactly **one review per product**, ensuring data integrity and authentic social proof.

### 📝 Advanced Admin CMS (Content Management System)
* Integrated **Jodit Editor** for a seamless "Word-like" experience, allowing administrators to publish SEO-optimized blog posts and news.
* Support for rich media, including direct image copy-paste and base64 encoding.

### 🎟️ Voucher & Promotion Management
* Full CRUD system for discount codes with a dedicated "Sale" landing page for users.
* Integrated one-click "Copy Code" functionality to enhance conversion rates.

### 📦 Order Lifecycle Management
* Real-time tracking of order statuses (Pending, Shipping, Completed).
* Integrated "Review" and "Feedback" triggers directly within the user's order history for post-purchase engagement.

```bash
git clone [https://github.com/ccyuaw/NhungRose-Ecommerce.git](https://github.com/ccyuaw/NhungRose-Ecommerce.git)
cd NhungRose-Ecommerce
