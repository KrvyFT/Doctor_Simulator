        const NAMES = {
            surnames: ["王", "李", "张", "刘", "陈", "杨", "黄", "赵", "周", "吴", "徐", "孙", "马", "朱", "胡",
                "郭", "何", "林", "高", "罗", "郑", "梁", "谢", "宋", "唐", "许", "韩", "冯", "邓", "曹", "彭", "曾",
                "肖", "田", "董", "袁", "潘", "于", "蒋", "蔡", "余", "杜", "叶", "程", "魏", "苏", "吕", "丁", "任",
                "卢"
            ],
            maleGiven: ["伟", "强", "磊", "军", "勇", "明", "超", "辉", "建", "文", "华", "平", "宇", "浩", "凯",
                "俊", "杰", "涛", "鹏", "飞", "鑫", "祥", "瑞", "博", "泽", "晨", "阳", "航", "宁", "志强", "建国",
                "海峰", "永强", "大伟", "文博"
            ],
            femaleGiven: ["芳", "娜", "敏", "静", "丽", "艳", "娟", "霞", "秀英", "桂英", "婷", "雪", "倩", "琳",
                "欣", "颖", "洁", "璐", "梓涵", "雨萌", "悦", "雅", "彤", "琪", "妍", "佳", "慧", "晓丽", "玉梅",
                "爱玲", "淑珍", "文静"
            ]
        };

        function randomName(sex) {
            const s = NAMES.surnames[Math.floor(Math.random() * NAMES.surnames.length)];
            const gNamePool = sex === 'male' ? NAMES.maleGiven : NAMES.femaleGiven;
            const g = gNamePool[Math.floor(Math.random() * gNamePool.length)];
            return s + g;
        }

        function randomAge(range) {
            return Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
        }

        function renderFace(faceId, size) {
            const s = size || 32;
            const faces = {
                F0: { bg: '#ffe566', cx: '#333', cy: '#333', mouth: 'arc_smile', extra: '' },
                F1: { bg: '#7dce82', cx: '#333', cy: '#333', mouth: 'smile', extra: '' },
                F2: { bg: '#7ec8e3', cx: '#333', cy: '#333', mouth: 'flat', extra: '' },
                F3: { bg: '#f5a623', cx: '#333', cy: '#333', mouth: 'flat_down', extra: 'brow' },
                F4: { bg: '#e67e22', cx: '#333', cy: '#333', mouth: 'open', extra: 'brow_angry' },
                F5: { bg: '#e74c3c', cx: '#333', cy: '#333', mouth: 'fangs', extra: 'brow_angry' },
                F6: { bg: '#8b2252', cx: '#fff', cy: '#fff', mouth: 'fangs', extra: 'horns' },
                F7: { bg: '#1a1a1a', cx: '#fff', cy: '#fff', mouth: 'zigzag', extra: 'horns' },
                F8: { bg: '#eceff1', cx: '#333', cy: '#333', mouth: 'none', extra: '' },
                F9: { bg: '#CFD8DC', cx: '#333', cy: '#333', mouth: 'tick', extra: '' }
            };
            const f = faces[faceId] || faces.F2;
            let mouthSvg = '';
            if (f.mouth === 'arc_smile') mouthSvg = '<path d="M8,16 Q16,22 24,16" stroke="' + f.cx +
                '" stroke-width="2" fill="none" stroke-linecap="round"/>';
            else if (f.mouth === 'smile') mouthSvg = '<path d="M9,17 Q16,21 23,17" stroke="' + f.cx +
                '" stroke-width="2" fill="none" stroke-linecap="round"/>';
            else if (f.mouth === 'flat') mouthSvg = '<line x1="9" y1="18" x2="23" y2="18" stroke="' + f.cx +
                '" stroke-width="2" stroke-linecap="round"/>';
            else if (f.mouth === 'flat_down') mouthSvg = '<path d="M9,17 Q16,15 23,17" stroke="' + f.cx +
                '" stroke-width="2" fill="none" stroke-linecap="round"/>';
            else if (f.mouth === 'open') mouthSvg = '<ellipse cx="16" cy="20" rx="5" ry="3" fill="' + f.cx +
                '"/>';
            else if (f.mouth === 'fangs') mouthSvg = '<path d="M11,18 L16,14 L21,18 L18,22 L14,22 Z" fill="' + f
                .cx + '"/>';
            else if (f.mouth === 'zigzag') mouthSvg = '<path d="M9,18 L12,16 L14,18 L16,16 L18,18 L20,16 L23,18" stroke="' +
                f.cx + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
            else if (f.mouth === 'tick') mouthSvg = '<path d="M11,18 L15,22 L21,14" stroke="#047857" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
            else mouthSvg = '';

            let extraSvg = '';
            if (f.extra === 'brow') extraSvg =
                '<line x1="9" y1="9" x2="12" y2="11" stroke="' + f.cx +
                '" stroke-width="1.5" stroke-linecap="round"/><line x1="23" y1="9" x2="20" y2="11" stroke="' +
                f.cx + '" stroke-width="1.5" stroke-linecap="round"/>';
            else if (f.extra === 'brow_angry') extraSvg =
                '<line x1="8" y1="9" x2="13" y2="8" stroke="' + f.cx +
                '" stroke-width="1.5" stroke-linecap="round"/><line x1="24" y1="9" x2="19" y2="8" stroke="' +
                f.cx + '" stroke-width="1.5" stroke-linecap="round"/>';
            else if (f.extra === 'horns') extraSvg =
                '<path d="M8,8 L4,2 M24,8 L28,2" stroke="' + f.cx +
                '" stroke-width="2" stroke-linecap="round" fill="none"/>';

            const eyeSvg = f.cy !== '#333' ?
                '<circle cx="11" cy="13" r="2.5" fill="' + f.cx + '"/><circle cx="21" cy="13" r="2.5" fill="' +
                f.cx + '"/>' :
                f.mouth === 'tick' ?
                '<circle cx="11" cy="13" r="2" fill="' + f.cx + '"/><circle cx="21" cy="13" r="2" fill="' + f
                .cx + '"/>' :
                '<circle cx="11" cy="13" r="2.2" fill="' + f.cx +
                '"/><circle cx="21" cy="13" r="2.2" fill="' + f.cx + '"/>';

            return `<svg width="${s}" height="${s}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;">
      <circle cx="16" cy="16" r="14" fill="${f.bg}" stroke="${f.cx}" stroke-width="1.5"/>
      ${eyeSvg}
      ${mouthSvg}
      ${extraSvg}
    </svg>`;
        }

        // ========== GAME STATE ==========
