import Image from "next/image";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <span className={styles.badge}>
          {product.badge || "HOT"}
        </span>

        <button className={styles.favorite} aria-label="Yêu thích">
          ♡
        </button>

        <Image
          src={product.image}
          alt={product.name}
          width={320}
          height={240}
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <span className={styles.category}>
          {product.category}
        </span>

        <h3 className={styles.name}>{product.name}</h3>

        <div className={styles.rating}>
          <span>★★★★★</span>
          <small>({product.reviews || 0} đánh giá)</small>
        </div>

        <strong className={styles.price}>
          {Number(product.price).toLocaleString("vi-VN")}đ
        </strong>

        <del className={styles.oldPrice}>
          {Number(product.oldPrice || 0).toLocaleString("vi-VN")}đ
        </del>

        <button className={styles.addButton}>
          + Thêm vào giỏ
        </button>
      </div>
    </article>
  );
}