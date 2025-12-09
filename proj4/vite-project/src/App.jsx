"use client";

import { motion, scale, useScroll } from "motion/react";

export default function ScrollLinked() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      {/* <motion.div
        id="scroll-indicator"
        style={{
          scaleX: scrollYProgress,
          position: "fixed",
          top: 10,
          left: 0,
          right: 0,
          height: 10,
          originX: 1,
          backgroundColor: "#111",
        }}
      /> */}
      <motion.div
        onDragEnter={{
          scale: 0.5,
        }}
        dragConstraints={{
          bottom: 2.6,
          top: 2.6,
          right: 0.4,
          left: 0.4,
        }}
        className="box"
      ></motion.div>
      <Content />
    </>
  );
}

/**
 * ==============   Utils   ================
 */

function Content() {
  return (
    <>
      <article
        style={{
          maxWidth: 500,
          padding: "150px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. In nobis,
          commodi quo, enim perspiciatis sed possimus ipsam nostrum facere
          incidunt nam, at consequatur distinctio praesentium. Praesentium
          consectetur assumenda voluptatem adipisci nulla earum, necessitatibus
          eligendi.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore earum
          ea accusamus debitis? Reprehenderit nulla, dolore ratione accusamus
          saepe eum perferendis. Minus neque iure libero alias aut natus
          incidunt non illo praesentium dolore. Temporibus aliquam ducimus alias
          accusamus, quae cupiditate accusantium ea, sunt corporis illum
          perspiciatis et dolor, velit dignissimos est sapiente. Dignissimos
          perspiciatis praesentium iure porro ab optio numquam asperiores,
          cupiditate <br />
          <br />
          <br /> quae cumque velit exercitationem nobis, impedit veniam tenetur.
          Nam impedit facere eos natus nulla laborum architecto, blanditiis
          corrupti numquam possimus saepe. Quisquam doloribus praesentium,
          obcaecati ratione odio id sunt autem accusantium, repellat tenetur
          nisi, porro voluptatem ipsam asperiores.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque
          dolorem a architecto quod id rem ducimus cumque illum illo nisi ex
          asperiores unde rerum distinctio, cupiditate sed iusto minus beatae ut
          voluptatem aliquid voluptatum quasi commodi doloribus! Officia
          laudantium nisi voluptatibus eveniet tempore reprehenderit nesciunt
          libero illum iure, rem quo sequi sint natus nulla porro, aliquid
          possimus assumenda! Harum veritatis consequatur aut officia doloribus
          saepe debitis deserunt ab quo? Dolores nulla soluta accusantium
          aliquid. Illum recusandae at iure consequuntur dolores qui animi,
          ducimus laboriosam exercitationem voluptates nostrum esse saepe
          veritatis in itaque blanditiis dolorum sequi sunt non doloremque dolor
          nam ullam dicta. Porro nesciunt aliquid quam nobis aliquam. Assumenda
          possimus optio pariatur. Aperiam ipsam odio explicabo porro beatae
          quam doloremque itaque asperiores? Vitae corrupti dolorum, dignissimos
          sint, accusamus cum nesciunt aliquam pariatur eligendi odit
          distinctio, perferendis maiores quasi illum animi! Odit nemo
          aspernatur ea
          <br />
          <br />
          <br /> nisi officiis est, voluptatibus ab. Numquam deleniti explicabo
          quaerat sunt odit, tempora iste at in aspernatur omnis quisquam nulla
          quasi voluptatem, dignissimos accusamus ea libero tenetur qui
          obcaecati! Delectus similique neque placeat eius accusamus, fugit
          minima pariatur assumenda nobis, incidunt iusto nulla! Totam
          necessitatibus, fugit assumenda natus corrupti quaerat quas
          voluptatibus, expedita nesciunt maiores repudiandae sed.
        </p>
        <p>Quisque convallis ligula non magna efficitur tincidunt.</p>
      </article>
    </>
  );
}
