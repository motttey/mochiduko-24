"use client";

import { Image, Grid, Divider, Box } from "@mantine/core";
import React from "react";

import { pixivApiUrl } from "@/app/data/constants";
import styles from "@/app/page.module.css";
import CanvasClickContainer from "@/components/CanvasClickContainer";

interface MyLink {
  title: string;
  src: string;
  url: string;
  flex?: number;
}

const fetchUrl = (id: string) =>
  `${pixivApiUrl}?illust_id=${id || ""}&mode=sns-automator`;

const myLinks: Array<MyLink> = [
  {
    title: "pixiv",
    src: fetchUrl("56266129"),
    url: "https://www.pixiv.net/users/415546",
    flex: 12,
  },
  {
    title: "BOOTH",
    src: fetchUrl("58885220"),
    url: "https://motitago.booth.pm/",
    flex: 6,
  },
  {
    title: "Skeb",
    src: fetchUrl("86992637"),
    url: "https://skeb.jp/@mt_tg",
    flex: 6,
  },
  {
    title: "deviantART",
    src: fetchUrl("49554002"),
    url: "https://www.deviantart.com/motttey",
    flex: 6,
  },
  {
    title: "weibo",
    src: fetchUrl("56608401"),
    url: "https://weibo.com/7310121728",
    flex: 6,
  },
  {
    title: "X (Twitter)",
    src: fetchUrl("98419049"),
    url: "https://twitter.com/mt_tg",
    flex: 12,
  },
  {
    title: "Instagram",
    src: fetchUrl("49339965"),
    url: "https://www.instagram.com/tagosaku_mochiduki",
    flex: 6,
  },
  {
    title: "Hatena Blog",
    src: fetchUrl("83975466"),
    url: "http://motttey.hatenablog.com/",
    flex: 6,
  },
  {
    title: "Threads",
    src: fetchUrl("110011678"),
    url: "https://www.threads.net/@tagosaku_mochiduki",
    flex: 6,
  },
  {
    title: "Misskey.io",
    src: fetchUrl("98440437"),
    url: "https://misskey.io/@mt_tg",
    flex: 6,
  },
  {
    title: "Bluesky",
    src: fetchUrl("89634560"),
    url: "https://bsky.app/profile/motttey.bsky.social",
    flex: 6,
  },
  {
    title: "Note",
    src: fetchUrl("129505660"),
    url: "https://note.com/mt_tg",
    flex: 6,
  },
];

// リンクの配列を偶数行ごとにパターンに分割する
const chunkArray = (array: Array<MyLink>) => {
  const results = [];
  let count = 0;

  while (count < array.length) {
    if (results.length % 2 === 0) {
      // 偶数行: 4要素
      results.push(array.slice(count, count + 4));
      count += 4;
    } else {
      // 奇数行: 3要素
      results.push(array.slice(count, count + 3));
      count += 3;
    }
  }

  return results;
};

const EgoLink: React.FC = () => {
  const groupedLinks = chunkArray(myLinks);
  return (
    <CanvasClickContainer
      id="egoLinkContainer"
      className={styles.egoLinkContainer}
    >
      <Grid my="lg">
        <Grid.Col>
          <Divider
            className={styles.commonDivider}
            label={
              <>
                <Box ml={5}>
                  <h3>望月田吾作のリンク</h3>
                </Box>
              </>
            }
          />
        </Grid.Col>
        <div className={styles.diamondContainer}>
          {groupedLinks.map((group, groupIdx) => (
            <div
              className={`${styles.diamondRow} ${
                groupIdx % 2 === 0
                  ? styles.diamondRowEven
                  : styles.diamondRowOdd
              }`}
              key={group[0].url}
            >
              {group.map((link) => (
                <div
                  className={styles.diamond}
                  key={link.url}
                >
                  <a
                    href={link.url}
                    className={"linkHref"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="relative aspect-square">
                      <Image
                        className={styles.linkImage}
                        src={link.src}
                        style={{ objectFit: "cover" }}
                        fit="cover"
                        alt={link.title}
                      />
                      <p>{link.title}</p>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Grid>
    </CanvasClickContainer>
  );
};

export default EgoLink;
