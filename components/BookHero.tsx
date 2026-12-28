/**
 * The CCRM logo at full size: its light bulb holds a photo of the children,
 * rising out of the open book. Page shapes are traced from the logo artwork.
 */
const pages = [
  { fill: "#36383D", closed: "70deg", d: "M260 1281C255 1255 268 1250 276 1228C283 1212 295 1216 330 1216C560 1222 730 1270 873 1367C640 1300 480 1275 260 1281Z" },
  { fill: "#E62226", closed: "50deg", d: "M418 1162C425 1120 425 1100 445 1107C600 1145 720 1210 835 1290Q853 1305 855 1319C720 1250 590 1180 418 1162Z" },
  { fill: "#fff", stroke: "#36383D", closed: "30deg", d: "M938 1345C890 1255 745 1080 580 1031C557 1025 552 1040 539 1082C537 1105 565 1106 614 1122C745 1188 805 1220 875 1288C907 1315 920 1342 938 1345Z" },
  { fill: "#0084C9", closed: "-70deg", d: "M1018 1369C1120 1300 1230 1255 1345 1238C1480 1218 1600 1207 1615 1221C1630 1235 1645 1275 1645 1294L1400 1298C1200 1310 1120 1340 1018 1369Z" },
  { fill: "#009C4B", closed: "-50deg", d: "M1013 1346C1080 1240 1280 1145 1440 1107C1458 1105 1460 1125 1467 1160C1466 1170 1440 1168 1400 1178C1250 1212 1150 1250 1070 1305Q1035 1338 1013 1346Z" },
  { fill: "#FDCB0F", stroke: "#36383D", closed: "-30deg", d: "M958 1357C1005 1272 1065 1185 1195 1097C1235 1067 1292 1028 1311 1030C1330 1037 1343 1067 1341 1089C1338 1104 1307 1105 1267 1122C1176 1163 1074 1234 1014 1294C990 1318 972 1350 958 1357Z" },
];

const rays = [-96, -76, -57, -38, -19, 0, 19, 38, 57, 76, 96];

const BookHero = () => (
  <svg
    viewBox="235 90 1435 1290"
    role="img"
    aria-label="Children laughing and waving, pictured inside the CCRM light bulb above an open book"
    className="h-auto w-full overflow-visible"
  >
    <defs>
      <clipPath id="bulb">
        <path
          transform="translate(946 1030) scale(1.36) translate(-946 -1030)"
          d="M822 1025C790 930 645 850 645 737C645 690 660 650 695 595C740 525 840 483 950 483C1060 483 1160 530 1205 595C1235 640 1247 690 1247 737C1247 800 1215 850 1180 890C1130 940 1095 970 1070 1025C990 1033 900 1033 822 1025Z"
        />
      </clipPath>
    </defs>

    {rays.map((angle, i) => (
      <line
        key={angle}
        className="book-ray"
        style={{ animationDelay: `${700 + i * 45}ms` }}
        x1="946"
        x2="946"
        y1="150"
        y2="212"
        stroke="#FDCB0F"
        strokeWidth="42"
        strokeLinecap="round"
        transform={`rotate(${angle} 946 650)`}
      />
    ))}

    <g clipPath="url(#bulb)">
      <rect x="500" y="260" width="900" height="800" fill="#FDCB0F" />
      <image
        href="/web/hero-image.webp"
        x="436"
        y="270"
        width="1020"
        height="765"
        preserveAspectRatio="xMidYMid slice"
      />
    </g>

    <g fill="#2E3192">
      <path d="M804 1076C800 1050 815 1044 840 1047C920 1052 960 1052 1020 1049C1060 1045 1088 1044 1088 1064C1086 1080 1070 1080 1020 1084C940 1090 850 1090 804 1076Z" />
      <path d="M829 1134C825 1108 838 1104 860 1106C920 1111 960 1111 1000 1108C1040 1104 1058 1106 1058 1123C1055 1140 1035 1138 1000 1142C940 1148 860 1147 829 1134Z" />
      <path d="M869 1174C885 1163 940 1168 965 1167C1005 1166 1022 1168 1021 1176C1000 1216 872 1220 869 1174Z" />
    </g>

    {pages.map((page, i) => (
      <path
        key={page.d}
        className="book-page"
        style={{ "--closed": page.closed, animationDelay: `${150 + (i % 3) * 90}ms` } as React.CSSProperties}
        d={page.d}
        fill={page.fill}
        stroke={page.stroke}
        strokeWidth={page.stroke ? 16 : undefined}
        strokeLinejoin="round"
      />
    ))}
  </svg>
);

export default BookHero;
