        // ========== DATA LAYER (embedded for standalone operation) ==========
        const ABBREV_TIPS = [{
            id: 'ct',
            abbreviation: 'CT',
            zhFull: '计算机断层扫描',
            enFull: 'Computed Tomography',
            meaning: '用 X 线断层重建人体截面影像的检查。',
            usage: '用于头颅、胸腹等结构评估【审】。'
        }, {
            id: 'mri',
            abbreviation: 'MRI',
            zhFull: '磁共振成像',
            enFull: 'Magnetic Resonance Imaging',
            meaning: '利用磁场与射频信号成像，无电离辐射。',
            usage: '用于神经系统、软组织等精细评估【审】。'
        }, {
            id: 'us',
            abbreviation: 'US',
            zhFull: '超声检查',
            enFull: 'Ultrasonography',
            meaning: '用超声波观察脏器形态与血流的检查。',
            usage: '常用于腹部、泌尿系、血管等筛查【审】。'
        }, {
            id: 'ecg',
            abbreviation: 'ECG',
            zhFull: '心电图',
            enFull: 'Electrocardiogram',
            meaning: '记录心脏电活动的体表检查。',
            usage: '筛查心律失常、缺血、电解质相关改变等【审】。'
        }, {
            id: 'egfr',
            abbreviation: 'eGFR',
            zhFull: '估算肾小球滤过率',
            enFull: 'estimated Glomerular Filtration Rate',
            meaning: '由肌酐等估算的肾脏滤过功能指标。',
            usage: '评估慢性/急性肾损伤程度【审】。'
        }, {
            id: 'abg',
            abbreviation: 'ABG',
            zhFull: '动脉血气分析',
            enFull: 'Arterial Blood Gas',
            meaning: '动脉血酸碱与气体分压分析。',
            usage: '评估呼吸衰竭、代谢性酸中毒等【审】。'
        }, {
            id: 'bun',
            abbreviation: 'BUN',
            zhFull: '血尿素氮',
            enFull: 'Blood Urea Nitrogen',
            meaning: '反映蛋白质代谢与肾功能的血生化项。',
            usage: '常与肌酐一起评估肾功能【审】。'
        }, {
            id: 'cr',
            abbreviation: 'Cr',
            zhFull: '血肌酐',
            enFull: 'Creatinine',
            meaning: '肌肉代谢产物，经肾排泄的血指标。',
            usage: '评估肾功能的常用项目【审】。'
        }, {
            id: 'ck',
            abbreviation: 'CK',
            zhFull: '肌酸激酶',
            enFull: 'Creatine Kinase',
            meaning: '一种主要存在于骨骼肌与心肌的酶。',
            usage: '血中升高常见于横纹肌损伤、心肌梗死等，需结合临床判断【审】。'
        }, {
            id: 'ua',
            abbreviation: 'UA',
            zhFull: '尿常规',
            enFull: 'Urinalysis',
            meaning: '尿液物理、化学与镜检的基础检查。',
            usage: '筛查血尿、蛋白尿、感染等【审】。'
        }, {
            id: 'cbc',
            abbreviation: 'CBC',
            zhFull: '血常规',
            enFull: 'Complete Blood Count',
            meaning: '血液细胞成分的基础化验组合。',
            usage: '了解贫血、感染、血小板等情况【审】。'
        }, {
            id: 'bnp',
            abbreviation: 'BNP',
            zhFull: '脑钠肽',
            enFull: 'B-type Natriuretic Peptide',
            meaning: '心室负荷相关的肽类标志物。',
            usage: '辅助心衰等判断【审】。'
        }, {
            id: 'ctn',
            abbreviation: 'cTn',
            zhFull: '肌钙蛋白',
            enFull: 'Cardiac Troponin',
            meaning: '心肌损伤高特异标志物。',
            usage: '急性冠脉综合征等评估【审】。'
        }, {
            id: 'ddimer',
            abbreviation: 'D-dimer',
            zhFull: 'D-二聚体',
            enFull: 'D-dimer',
            meaning: '纤溶过程产生的降解产物。',
            usage: '辅助血栓栓塞等排查【审】。'
        }, {
            id: 'ctpa',
            abbreviation: 'CTPA',
            zhFull: '计算机断层肺动脉造影',
            enFull: 'CT Pulmonary Angiography',
            meaning: '增强 CT 观察肺动脉的检查。',
            usage: '疑肺栓塞时常用【审】。'
        }, {
            id: 'tsh',
            abbreviation: 'TSH',
            zhFull: '促甲状腺激素',
            enFull: 'Thyroid-Stimulating Hormone',
            meaning: '垂体调节甲状腺的激素水平。',
            usage: '甲亢/甲减筛查【审】。'
        }, {
            id: 'ft4',
            abbreviation: 'FT4',
            zhFull: '游离甲状腺素',
            enFull: 'Free Thyroxine',
            meaning: '有生物活性的甲状腺素游离部分。',
            usage: '与 TSH 一起评估甲功【审】。'
        }, {
            id: 'anca',
            abbreviation: 'ANCA',
            zhFull: '抗中性粒细胞胞质抗体',
            enFull: 'Anti-Neutrophil Cytoplasmic Antibody',
            meaning: '一类自身抗体。',
            usage: '辅助某些血管炎诊断【审】。'
        }, {
            id: 'antigbm',
            abbreviation: '抗 GBM',
            zhFull: '抗肾小球基底膜抗体',
            enFull: 'Anti-Glomerular Basement Membrane Antibody',
            meaning: '针对肾小球基底膜的自身抗体。',
            usage: '辅助抗 GBM 病等诊断【审】。'
        }, {
            id: 'copd',
            abbreviation: 'COPD',
            zhFull: '慢性阻塞性肺疾病',
            enFull: 'Chronic Obstructive Pulmonary Disease',
            meaning: '气流受限为特征的慢性呼吸道疾病。',
            usage: '呼吸困难鉴别背景【审】。'
        }, {
            id: 'pe',
            abbreviation: 'PE',
            zhFull: '肺栓塞',
            enFull: 'Pulmonary Embolism',
            meaning: '肺动脉被栓子堵塞。',
            usage: '胸痛气促鉴别【审】。'
        }, {
            id: 'acs',
            abbreviation: 'ACS',
            zhFull: '急性冠脉综合征',
            enFull: 'Acute Coronary Syndrome',
            meaning: '心肌缺血相关急性综合征统称。',
            usage: '胸痛急症鉴别【审】。'
        }, {
            id: 'sle',
            abbreviation: 'SLE',
            zhFull: '系统性红斑狼疮',
            enFull: 'Systemic Lupus Erythematosus',
            meaning: '系统性自身免疫病。',
            usage: '多系统受累背景【审】。'
        }, {
            id: 'tls',
            abbreviation: 'TLS',
            zhFull: '肿瘤溶解综合征',
            enFull: 'Tumor Lysis Syndrome',
            meaning: '肿瘤细胞快速破坏致代谢紊乱。',
            usage: '肿瘤急症识别【审】。'
        }, {
            id: 'dka',
            abbreviation: 'DKA',
            zhFull: '糖尿病酮症酸中毒',
            enFull: 'Diabetic Ketoacidosis',
            meaning: '胰岛素不足导致的酮症酸中毒急症。',
            usage: '糖尿病急症识别与处理教学【审】。'
        }, {
            id: 'inr',
            abbreviation: 'INR',
            zhFull: '国际标准化比值',
            enFull: 'International Normalized Ratio',
            meaning: '抗凝监测的标准化凝血指标。',
            usage: '华法林等监测【审】。'
        }];

        const DEPARTMENTS = [
            { id: 'nephrology', name: '肾内科', shortName: '肾内' },
            { id: 'cardiology', name: '心内科', shortName: '心内' },
            { id: 'neurology', name: '神经内科', shortName: '神内' },
            { id: 'neurosurgery', name: '神经外科', shortName: '神外' },
            { id: 'endocrinology', name: '内分泌科', shortName: '内分泌' },
            { id: 'gastroenterology', name: '消化内科', shortName: '消化' },
            { id: 'oncology', name: '肿瘤科', shortName: '肿瘤' },
            { id: 'immunology', name: '免疫科（风湿）', shortName: '免疫' },
            { id: 'pulmonology', name: '呼吸内科', shortName: '呼吸' },
            { id: 'ent', name: '耳鼻喉科', shortName: '耳鼻喉' },
            { id: 'dermatology', name: '皮肤科', shortName: '皮肤' },
            { id: 'general_internal', name: '普内科', shortName: '普内' },
            { id: 'general_surgery', name: '普外科', shortName: '普外' },
            { id: 'hematology', name: '血液科', shortName: '血液' },
            { id: 'psychiatry', name: '精神科', shortName: '精神' },
            { id: 'hepatobiliary', name: '肝胆内科', shortName: '肝胆' }
        ];

        const DRUGS = [
            { id: 'ns_iv', displayName: '0.9%氯化钠注射液', indication: '体液补充；静脉用药溶媒',
                category: '补液电解质', pinyin: 'luhuana', pinyinInitials: 'lhnzsy', tags: ['补液', '肾内'], harmful: false },
            { id: 'gs_iv', displayName: '5%葡萄糖注射液', indication: '能量补充与溶媒', category: '补液电解质',
                pinyin: 'putaotang', pinyinInitials: 'pttyzs', tags: ['补液'], harmful: false },
            { id: 'gs10_iv', displayName: '10%葡萄糖注射液', indication: '低血糖处理；与胰岛素联用转移钾【审】',
                category: '补液电解质', pinyin: 'putaotang10', pinyinInitials: 'pttyzs10', tags: ['补液', '内分泌'],
                harmful: false },
            { id: 'kcl_iv', displayName: '氯化钾注射液', indication: '补钾（高钾时禁用）', category: '补液电解质',
                pinyin: 'luhuajia', pinyinInitials: 'lhj', tags: ['补钾', '肾内'], harmful: false },
            { id: 'caglu_iv', displayName: '葡萄糖酸钙注射液', indication: '拮抗高钾心脏毒性；补钙【审】',
                category: '补液电解质', pinyin: 'putaotangsuan', pinyinInitials: 'pttsg', tags: ['补钙', '肾内'], harmful: false },
            { id: 'na_bicarb', displayName: '碳酸氢钠注射液', indication: '代谢性酸中毒纠正【审】', category: '补液电解质',
                pinyin: 'tansuanqingna', pinyinInitials: 'tsqn', tags: ['纠酸', '肾内'], harmful: false },
            { id: 'ringer_iv', displayName: '复方氯化钠注射液（林格液）', indication: '等渗扩容与电解质补充【审】',
                category: '补液电解质', pinyin: 'lingey', pinyinInitials: 'lgy', tags: ['补液', '外科'], harmful: false },
            { id: 'albumin_iv', displayName: '人血白蛋白注射液', indication: '低蛋白血症、部分休克辅助扩容【审】',
                category: '补液电解质', pinyin: 'renxuebaidan', pinyinInitials: 'rxbdb', tags: ['补液', '肝胆', '肾内'],
                harmful: false },
            { id: 'mag_sulfate', displayName: '硫酸镁注射液', indication: '低镁、子痫等（游戏简化）【审】',
                category: '补液电解质', pinyin: 'liusuanmei', pinyinInitials: 'lsm', tags: ['电解质', '全科'], harmful: false },
            { id: 'phosphate_k', displayName: '磷酸钾注射液', indication: '严重低磷补充【审】', category: '补液电解质',
                pinyin: 'linsuanjia', pinyinInitials: 'lsj', tags: ['电解质', 'ICU'], harmful: false },
            { id: 'furosemide_tab', displayName: '呋塞米片（速尿）', indication: '水肿、心衰、部分高血压的利尿',
                category: '利尿', pinyin: 'fusaimi', pinyinInitials: 'fsm', tags: ['利尿', '心内', '肾内'], harmful: false },
            { id: 'furosemide_iv', displayName: '呋塞米注射液（速尿）', indication: '急性肺水肿、少尿需静脉利尿【审】',
                category: '利尿', pinyin: 'fusaimi', pinyinInitials: 'fsmyzs', tags: ['利尿', '心内', '肾内'], harmful: false },
            { id: 'spironolactone', displayName: '螺内酯片（安体舒通）', indication: '保钾利尿；醛固酮增多等【审】',
                category: '利尿', pinyin: 'luoneizhi', pinyinInitials: 'lnz', tags: ['利尿', '心内', '肾内'], harmful: false },
            { id: 'torasemide', displayName: '托拉塞米片', indication: '袢利尿，心衰水肿等【审】', category: '利尿',
                pinyin: 'tuolasaimi', pinyinInitials: 'tlsm', tags: ['利尿', '心内', '肾内'], harmful: false },
            { id: 'hydrochlorothiazide', displayName: '氢氯噻嗪片', indication: '轻中度高血压与水肿利尿【审】',
                category: '利尿', pinyin: 'qinglvsaiqin', pinyinInitials: 'qlsq', tags: ['利尿', '心内'],
                harmful: false },
            { id: 'mannitol_iv', displayName: '甘露醇注射液', indication: '颅高压脱水降颅压【审】', category: '利尿',
                pinyin: 'ganluchun', pinyinInitials: 'glc', tags: ['脱水', '神内', '神外'], harmful: false },
            { id: 'acetazolamide', displayName: '乙酰唑胺片', indication: '利尿；高原病/青光眼等教学场景【审】',
                category: '利尿', pinyin: 'yixianzuoan', pinyinInitials: 'yxza', tags: ['利尿', '全科'], harmful: false },
            { id: 'nifedipine', displayName: '硝苯地平片（心痛定）', indication: '高血压、心绞痛【审】', category: '降压',
                pinyin: 'xiaobendiping', pinyinInitials: 'xbdp', tags: ['降压', '心内'], harmful: false },
            { id: 'amlodipine', displayName: '苯磺酸氨氯地平片（络活喜）', indication: '高血压【审】', category: '降压',
                pinyin: 'anlvdiping', pinyinInitials: 'aldp', tags: ['降压', '心内', '肾内'], harmful: false },
            { id: 'valsartan', displayName: '缬沙坦胶囊（代文）', indication: '高血压；蛋白尿相关【审】', category: '降压',
                pinyin: 'xieshatan', pinyinInitials: 'xst', tags: ['降压', '心内', '肾内'], harmful: false },
            { id: 'losartan', displayName: '氯沙坦钾片（科素亚）', indication: '高血压；蛋白尿相关【审】', category: '降压',
                pinyin: 'lvshatan', pinyinInitials: 'lst', tags: ['降压', '心内', '肾内'], harmful: false },
            { id: 'metoprolol', displayName: '酒石酸美托洛尔片（倍他乐克）', indication: '心率血压控制【审】',
                category: '降压', pinyin: 'meituoluoer', pinyinInitials: 'mteer', tags: ['降压', '心内'], harmful: false },
            { id: 'bisoprolol', displayName: '富马酸比索洛尔片（康忻）', indication: '高血压、心衰心率控制【审】',
                category: '降压', pinyin: 'bisuoluoer', pinyinInitials: 'bsle', tags: ['降压', '心内'], harmful: false },
            { id: 'enalapril', displayName: '马来酸依那普利片（悦宁定）', indication: '高血压；心衰；蛋白尿相关【审】',
                category: '降压', pinyin: 'yinafuli', pinyinInitials: 'ynpl', tags: ['降压', '心内', '肾内'], harmful: false },
            { id: 'irbesartan', displayName: '厄贝沙坦片（安博维）', indication: '高血压；糖尿病肾病相关【审】',
                category: '降压', pinyin: 'ebeishatan', pinyinInitials: 'ebst', tags: ['降压', '心内', '肾内'],
                harmful: false },
            { id: 'carvedilol', displayName: '卡维地洛片（达利全）', indication: '心衰、高血压【审】', category: '降压',
                pinyin: 'kaweidiluo', pinyinInitials: 'kwdl', tags: ['降压', '心内'], harmful: false },
            { id: 'urapidil_iv', displayName: '乌拉地尔注射液（压宁定）', indication: '高血压急症静脉降压【审】',
                category: '降压', pinyin: 'wuladier', pinyinInitials: 'wldl', tags: ['降压', '急诊'], harmful: false },
            { id: 'nitroprusside_iv', displayName: '硝普钠注射液', indication: '高血压急症/急性心衰静脉降压【审】',
                category: '降压', pinyin: 'xiaopuna', pinyinInitials: 'xpn', tags: ['降压', 'ICU'], harmful: false },
            { id: 'labetalol_iv', displayName: '盐酸拉贝洛尔注射液', indication: '高血压急症静脉降压【审】',
                category: '降压', pinyin: 'labeiluoer', pinyinInitials: 'lble', tags: ['降压', '急诊'], harmful: false },
            { id: 'aspirin', displayName: '阿司匹林肠溶片（拜阿司匹灵）', indication: '抗血小板【审】', category: '心血管',
                pinyin: 'asipilin', pinyinInitials: 'aspl', tags: ['抗血小板', '心内', '神内'], harmful: false },
            { id: 'clopidogrel', displayName: '硫酸氢氯吡格雷片（波立维）', indication: '抗血小板【审】',
                category: '心血管', pinyin: 'lubigelei', pinyinInitials: 'lbgl', tags: ['抗血小板', '心内', '神内'],
                harmful: false },
            { id: 'ticagrelor', displayName: '替格瑞洛片（倍林达）', indication: '急性冠脉综合征抗血小板【审】',
                category: '心血管', pinyin: 'tigeruiluo', pinyinInitials: 'tgrl', tags: ['抗血小板', '心内'], harmful: false },
            { id: 'atorvastatin', displayName: '阿托伐他汀钙片（立普妥）', indication: '调脂、冠心病二级预防【审】',
                category: '心血管', pinyin: 'atuofatating', pinyinInitials: 'atftt', tags: ['调脂', '心内'], harmful: false },
            { id: 'rosuvastatin', displayName: '瑞舒伐他汀钙片（可定）', indication: '调脂【审】', category: '心血管',
                pinyin: 'ruishufatating', pinyinInitials: 'rsftt', tags: ['调脂', '心内'], harmful: false },
            { id: 'nitroglycerin', displayName: '硝酸甘油片', indication: '心绞痛急救【审】', category: '心血管',
                pinyin: 'xiaosuangan', pinyinInitials: 'xsgy', tags: ['心绞痛', '心内'], harmful: false },
            { id: 'nitroglycerin_iv', displayName: '硝酸甘油注射液', indication: '急性心绞痛/心衰静脉扩血管【审】',
                category: '心血管', pinyin: 'xiaosuangan', pinyinInitials: 'xsgyyzs', tags: ['心血管', '心内'],
                harmful: false },
            { id: 'isosorbide', displayName: '单硝酸异山梨酯片（依姆多）', indication: '心绞痛预防【审】', category: '心血管',
                pinyin: 'danxiaosuan', pinyinInitials: 'dxsyslz', tags: ['心血管', '心内'], harmful: false },
            { id: 'heparin', displayName: '肝素钠注射液', indication: '抗凝【审】', category: '心血管', pinyin: 'gansu',
                pinyinInitials: 'gs', tags: ['抗凝', '心内', '血液'], harmful: false },
            { id: 'enoxaparin', displayName: '依诺肝素钠注射液（克赛）', indication: '抗凝【审】', category: '心血管',
                pinyin: 'yinuogansu', pinyinInitials: 'yngs', tags: ['抗凝', '心内', '外科'], harmful: false },
            { id: 'warfarin', displayName: '华法林钠片', indication: '口服抗凝【审】', category: '心血管',
                pinyin: 'huafalin', pinyinInitials: 'hfl', tags: ['抗凝', '心内'], harmful: false },
            { id: 'rivaroxaban', displayName: '利伐沙班片（拜瑞妥）', indication: '口服抗凝【审】', category: '心血管',
                pinyin: 'lifashaban', pinyinInitials: 'lfsb', tags: ['抗凝', '心内'], harmful: false },
            { id: 'digoxin', displayName: '地高辛片', indication: '慢性心衰、部分心律失常【审】', category: '心血管',
                pinyin: 'digaoxin', pinyinInitials: 'dgx', tags: ['心血管', '心内'], harmful: false },
            { id: 'amiodarone', displayName: '盐酸胺碘酮片（可达龙）', indication: '心律失常【审】', category: '心血管',
                pinyin: 'andiantong', pinyinInitials: 'adt', tags: ['抗心律失常', '心内'], harmful: false },
            { id: 'amiodarone_iv', displayName: '盐酸胺碘酮注射液（可达龙）', indication: '室速等急症抗心律失常【审】',
                category: '心血管', pinyin: 'andiantong', pinyinInitials: 'adtyzs', tags: ['抗心律失常', '心内'],
                harmful: false },
            { id: 'dopamine_iv', displayName: '盐酸多巴胺注射液', indication: '休克升压、心输出量支持【审】',
                category: '心血管', pinyin: 'duobaan', pinyinInitials: 'dba', tags: ['升压', 'ICU'], harmful: false },
            { id: 'norepi_iv', displayName: '去甲肾上腺素注射液', indication: '感染性休克等升压【审】', category: '心血管',
                pinyin: 'qujiashangxian', pinyinInitials: 'qyssxs', tags: ['升压', 'ICU'], harmful: false },
            { id: 'morphine_inj', displayName: '盐酸吗啡注射液', indication: '急性左心衰/剧痛【精麻，审】',
                category: '镇痛', pinyin: 'mafei', pinyinInitials: 'mf', tags: ['镇痛', '精麻'], harmful: false },
            { id: 'insulin_r', displayName: '人胰岛素注射液（优泌林 R）', indication: '降糖；高钾时与糖联用转移钾【审】',
                category: '降糖', pinyin: 'rende', pinyinInitials: 'ryds', tags: ['降糖', '内分泌', '肾内'], harmful: false },
            { id: 'insulin_glargine', displayName: '甘精胰岛素注射液（来得时）', indication: '长效基础胰岛素【审】',
                category: '降糖', pinyin: 'ganjing', pinyinInitials: 'gjyds', tags: ['降糖', '内分泌'], harmful: false },
            { id: 'metformin', displayName: '盐酸二甲双胍片（格华止）', indication: '2型糖尿病口服降糖【审】',
                category: '降糖', pinyin: 'erjiashuanggua', pinyinInitials: 'ejsg', tags: ['降糖', '内分泌'],
                harmful: false },
            { id: 'glimepiride', displayName: '格列美脲片（亚莫利）', indication: '2型糖尿病促泌剂【审】', category: '降糖',
                pinyin: 'gelieimeiniao', pinyinInitials: 'glmn', tags: ['降糖', '内分泌'], harmful: false },
            { id: 'acarbose', displayName: '阿卡波糖片（拜唐苹）', indication: '餐后血糖控制【审】', category: '降糖',
                pinyin: 'akabotang', pinyinInitials: 'akbt', tags: ['降糖', '内分泌'], harmful: false },
            { id: 'sitagliptin', displayName: '磷酸西格列汀片（捷诺维）', indication: 'DPP-4抑制剂降糖【审】',
                category: '降糖', pinyin: 'xigelieting', pinyinInitials: 'xglt', tags: ['降糖', '内分泌'], harmful: false },
            { id: 'dapagliflozin', displayName: '达格列净片（安达唐）', indication: 'SGLT2抑制剂【审】', category: '降糖',
                pinyin: 'dageliejing', pinyinInitials: 'dglj', tags: ['降糖', '心内', '肾内'], harmful: false },
            { id: 'empagliflozin', displayName: '恩格列净片（欧唐静）', indication: 'SGLT2抑制剂【审】', category: '降糖',
                pinyin: 'engeliejing', pinyinInitials: 'eglj', tags: ['降糖', '心内'], harmful: false },
            { id: 'hydrocortisone_iv', displayName: '氢化可的松注射液', indication: '过敏、肾上腺危象等应激【审】',
                category: '激素免疫抑制', pinyin: 'qinghuakeds', pinyinInitials: 'qhkds', tags: ['激素', '全科'],
                harmful: false },
            { id: 'methylpred_iv', displayName: '注射用甲泼尼龙琥珀酸钠（甲强龙）', indication: '炎症/免疫相关冲击【审】',
                category: '激素免疫抑制', pinyin: 'jiaponilong', pinyinInitials: 'jpnl', tags: ['激素', '肾内', '免疫'],
                harmful: false },
            { id: 'pred_tab', displayName: '醋酸泼尼松片', indication: '口服糖皮质激素【审】', category: '激素免疫抑制',
                pinyin: 'posong', pinyinInitials: 'pns', tags: ['激素', '全科'], harmful: false },
            { id: 'dexamethasone', displayName: '地塞米松注射液', indication: '抗炎抗过敏【审】', category: '激素免疫抑制',
                pinyin: 'disaimisong', pinyinInitials: 'dsmss', tags: ['激素', '全科'], harmful: false },
            { id: 'hydroxychloroquine', displayName: '硫酸羟氯喹片（纷乐）', indication: '系统性红斑狼疮等【审】',
                category: '激素免疫抑制', pinyin: 'qianglvkui', pinyinInitials: 'qlk', tags: ['免疫', '风湿'],
                harmful: false },
            { id: 'cyclophosphamide', displayName: '环磷酰胺片', indication: '免疫抑制/化疗【审】', category: '激素免疫抑制',
                pinyin: 'huanlinxianan', pinyinInitials: 'hlxa', tags: ['免疫', '肿瘤'], harmful: false },
            { id: 'mycophenolate', displayName: '吗替麦考酚酯胶囊（骁悉）', indication: '移植与自身免疫免疫抑制【审】',
                category: '激素免疫抑制', pinyin: 'matimai', pinyinInitials: 'mtmkfz', tags: ['免疫', '肾内'],
                harmful: false },
            { id: 'tacrolimus', displayName: '他克莫司胶囊（普乐可复）', indication: '移植与自身免疫免疫抑制【审】',
                category: '激素免疫抑制', pinyin: 'takemosi', pinyinInitials: 'tkms', tags: ['免疫', '肾内'],
                harmful: false },
            { id: 'cyclosporine', displayName: '环孢素软胶囊（新山地明）', indication: '免疫抑制【审】',
                category: '激素免疫抑制', pinyin: 'huanbaosu', pinyinInitials: 'hbs', tags: ['免疫', '肾内'],
                harmful: false },
            { id: 'methotrexate', displayName: '甲氨蝶呤片', indication: '风湿免疫/肿瘤【审】', category: '激素免疫抑制',
                pinyin: 'jiaan', pinyinInitials: 'jadl', tags: ['免疫', '风湿'], harmful: false },
            { id: 'azathioprine', displayName: '硫唑嘌呤片（依木兰）', indication: '免疫抑制【审】', category: '激素免疫抑制',
                pinyin: 'liuzuopiaoling', pinyinInitials: 'lzpl', tags: ['免疫', '消化'], harmful: false },
            { id: 'ceftriaxone', displayName: '注射用头孢曲松钠（罗氏芬）', indication: '抗感染【审】', category: '抗感染',
                pinyin: 'toubaoqusong', pinyinInitials: 'tbqs', tags: ['抗感染', '全科'], harmful: false },
            { id: 'cefuroxime', displayName: '注射用头孢呋辛钠（西力欣）', indication: '抗感染【审】', category: '抗感染',
                pinyin: 'toubaofuxin', pinyinInitials: 'tbfx', tags: ['抗感染', '全科'], harmful: false },
            { id: 'ceftazidime', displayName: '注射用头孢他啶', indication: '抗感染（含铜绿）【审】', category: '抗感染',
                pinyin: 'toubaotading', pinyinInitials: 'tbtd', tags: ['抗感染', '呼吸'], harmful: false },
            { id: 'cefoperazone_sulbactam', displayName: '注射用头孢哌酮舒巴坦钠（舒普深）', indication: '较广谱抗感染【审】',
                category: '抗感染', pinyin: 'toubaopaitong', pinyinInitials: 'tbpt', tags: ['抗感染', 'ICU'],
                harmful: false },
            { id: 'levofloxacin', displayName: '盐酸左氧氟沙星片（可乐必妥）', indication: '抗感染【审】', category: '抗感染',
                pinyin: 'zuoyangfushaxing', pinyinInitials: 'zyfsx', tags: ['抗感染', '泌尿'], harmful: false },
            { id: 'moxifloxacin', displayName: '盐酸莫西沙星片（拜复乐）', indication: '呼吸道感染等【审】',
                category: '抗感染', pinyin: 'moxishaxing', pinyinInitials: 'mxsx', tags: ['抗感染', '呼吸'],
                harmful: false },
            { id: 'meropenem', displayName: '注射用美罗培南', indication: '重症抗感染【审】', category: '抗感染',
                pinyin: 'meiluopeinan', pinyinInitials: 'mlpn', tags: ['抗感染', 'ICU'], harmful: false },
            { id: 'imipenem', displayName: '注射用亚胺培南西司他丁钠（泰能）', indication: '重症抗感染【审】',
                category: '抗感染', pinyin: 'yaanpeinan', pinyinInitials: 'yapn', tags: ['抗感染', 'ICU'],
                harmful: false },
            { id: 'vancomycin', displayName: '注射用盐酸万古霉素', indication: '耐甲氧西林革兰阳性菌等【审】',
                category: '抗感染', pinyin: 'wanggumeisu', pinyinInitials: 'wgms', tags: ['抗感染', 'ICU'],
                harmful: false },
            { id: 'linezolid', displayName: '利奈唑胺片（斯沃）', indication: '耐药革兰阳性菌【审】', category: '抗感染',
                pinyin: 'linaizuoan', pinyinInitials: 'lnza', tags: ['抗感染', 'ICU'], harmful: false },
            { id: 'metronidazole', displayName: '甲硝唑片', indication: '厌氧菌/原虫【审】', category: '抗感染',
                pinyin: 'jiaxiaozuo', pinyinInitials: 'jxz', tags: ['抗感染', '外科'], harmful: false },
            { id: 'tinidazole', displayName: '替硝唑片', indication: '厌氧菌感染等【审】', category: '抗感染',
                pinyin: 'tixiaozuo', pinyinInitials: 'txz', tags: ['抗感染', '外科'], harmful: false },
            { id: 'azithromycin', displayName: '阿奇霉素片（希舒美）', indication: '非典型病原体等【审】', category: '抗感染',
                pinyin: 'aqimeisu', pinyinInitials: 'aqms', tags: ['抗感染', '呼吸'], harmful: false },
            { id: 'piperacillin_tazo', displayName: '注射用哌拉西林钠他唑巴坦钠（特治星）', indication: '广谱抗感染【审】',
                category: '抗感染', pinyin: 'pailaxilin', pinyinInitials: 'plxltzbt', tags: ['抗感染', 'ICU'],
                harmful: false },
            { id: 'amoxicillin_clav', displayName: '阿莫西林克拉维酸钾片（奥先）', indication: '社区感染等【审】',
                category: '抗感染', pinyin: 'amoxilin', pinyinInitials: 'amxl', tags: ['抗感染', '耳鼻喉'], harmful: false },
            { id: 'oseltamivir', displayName: '磷酸奥司他韦胶囊（达菲）', indication: '流感抗病毒【审】', category: '抗感染',
                pinyin: 'aositawei', pinyinInitials: 'asthw', tags: ['抗病毒', '呼吸'], harmful: false },
            { id: 'acyclovir', displayName: '阿昔洛韦片', indication: '带状疱疹等疱疹病毒感染【审】', category: '抗感染',
                pinyin: 'axiluowei', pinyinInitials: 'axlw', tags: ['抗病毒', '皮肤'], harmful: false },
            { id: 'ganciclovir', displayName: '更昔洛韦注射液', indication: '巨细胞病毒等【审】', category: '抗感染',
                pinyin: 'gengxiluowei', pinyinInitials: 'gxlw', tags: ['抗病毒', '血液'], harmful: false },
            { id: 'fluconazole', displayName: '氟康唑胶囊（大扶康）', indication: '抗真菌【审】', category: '抗感染',
                pinyin: 'fukangzuo', pinyinInitials: 'fkz', tags: ['抗真菌', 'ICU'], harmful: false },
            { id: 'voriconazole', displayName: '伏立康唑片（威凡）', indication: '侵袭性真菌感染【审】', category: '抗感染',
                pinyin: 'fulikangzuo', pinyinInitials: 'flkz', tags: ['抗真菌', 'ICU'], harmful: false },
            { id: 'isoniazid', displayName: '异烟肼片', indication: '抗结核【审】', category: '抗感染', pinyin: 'yiyanjing',
                pinyinInitials: 'yyj', tags: ['抗结核', '呼吸'], harmful: false },
            { id: 'rifampicin', displayName: '利福平胶囊', indication: '抗结核【审】', category: '抗感染',
                pinyin: 'lifuping', pinyinInitials: 'lfp', tags: ['抗结核', '呼吸'], harmful: false },
            { id: 'omeprazole', displayName: '奥美拉唑肠溶胶囊（洛赛克）', indication: '抑酸、溃疡、上消化道出血辅助【审】',
                category: '消化肝病', pinyin: 'aomeilazuo', pinyinInitials: 'amlz', tags: ['抑酸', '消化'],
                harmful: false },
            { id: 'pantoprazole_iv', displayName: '注射用泮托拉唑钠', indication: '静脉抑酸【审】', category: '消化肝病',
                pinyin: 'pantuolazuo', pinyinInitials: 'ptlz', tags: ['抑酸', '消化'], harmful: false },
            { id: 'esomeprazole', displayName: '埃索美拉唑镁肠溶片（耐信）', indication: '抑酸【审】', category: '消化肝病',
                pinyin: 'aisuomeilazuo', pinyinInitials: 'asmlz', tags: ['抑酸', '消化'], harmful: false },
            { id: 'octreotide', displayName: '醋酸奥曲肽注射液（善宁）', indication: '食管静脉曲张出血等【审】',
                category: '消化肝病', pinyin: 'aoqutai', pinyinInitials: 'aqt', tags: ['消化', '肝胆'], harmful: false },
            { id: 'lactulose', displayName: '乳果糖口服溶液（杜密克）', indication: '肝性脑病辅助、便秘【审】',
                category: '消化肝病', pinyin: 'ruguotang', pinyinInitials: 'rgt', tags: ['肝胆', '消化'], harmful: false },
            { id: 'rifaximin', displayName: '利福昔明片', indication: '肝性脑病肠道抗菌等【审】', category: '消化肝病',
                pinyin: 'lifuximing', pinyinInitials: 'lfxm', tags: ['肝胆'], harmful: false },
            { id: 'ursodeoxycholic', displayName: '熊去氧胆酸胶囊（优思弗）', indication: '胆汁淤积、胆石相关【审】',
                category: '消化肝病', pinyin: 'xiongquyang', pinyinInitials: 'xqyds', tags: ['肝胆'], harmful: false },
            { id: 'polyene_phosphatidyl', displayName: '多烯磷脂酰胆碱胶囊（易善复）', indication: '辅助改善肝功能【审】',
                category: '消化肝病', pinyin: 'duoxi', pinyinInitials: 'dxlzxdj', tags: ['肝胆'], harmful: false },
            { id: 'entecavir', displayName: '恩替卡韦片（博路定）', indication: '慢性乙肝抗病毒【审】', category: '消化肝病',
                pinyin: 'entikawei', pinyinInitials: 'etkw', tags: ['抗病毒', '肝胆'], harmful: false },
            { id: 'tenofovir', displayName: '替诺福韦酯片（韦立得）', indication: '慢性乙肝抗病毒【审】',
                category: '消化肝病', pinyin: 'tinuofuwei', pinyinInitials: 'tnfw', tags: ['抗病毒', '肝胆'],
                harmful: false },
            { id: 'domperidone', displayName: '多潘立酮片（吗丁啉）', indication: '促胃肠动力【审】', category: '消化肝病',
                pinyin: 'duopanlitong', pinyinInitials: 'dplt', tags: ['消化'], harmful: false },
            { id: 'mosapride', displayName: '莫沙必利片', indication: '促胃肠动力【审】', category: '消化肝病',
                pinyin: 'moshabili', pinyinInitials: 'msbl', tags: ['消化'], harmful: false },
            { id: 'smectite', displayName: '蒙脱石散（思密达）', indication: '腹泻对症【审】', category: '消化肝病',
                pinyin: 'mengtuoshi', pinyinInitials: 'mts', tags: ['消化'], harmful: false },
            { id: 'loperamide', displayName: '盐酸洛哌丁胺胶囊（易蒙停）', indication: '止泻（感染慎用教学）【审】',
                category: '消化肝病', pinyin: 'luopaidingan', pinyinInitials: 'lpda', tags: ['消化'], harmful: false },
            { id: 'somatostatin_iv', displayName: '注射用生长抑素', indication: '静脉曲张出血等【审】',
                category: '消化肝病', pinyin: 'shengzhangyisu', pinyinInitials: 'scys', tags: ['消化', '肝胆'],
                harmful: false },
            { id: 'vitamin_k1', displayName: '维生素K1注射液', indication: '纠正维生素K缺乏相关出血【审】',
                category: '消化肝病', pinyin: 'weishengsuK1', pinyinInitials: 'wssk', tags: ['肝胆', '血液'],
                harmful: false },
            { id: 'albuterol', displayName: '硫酸沙丁胺醇吸入气雾剂（万托林）', indication: '支气管痉挛缓解【审】',
                category: '呼吸', pinyin: 'shadinganchun', pinyinInitials: 'sdac', tags: ['呼吸'], harmful: false },
            { id: 'budesonide', displayName: '布地奈德福莫特罗粉吸入剂（信必可）', indication: '哮喘/COPD维持【审】',
                category: '呼吸', pinyin: 'budinaide', pinyinInitials: 'bdnd', tags: ['呼吸'], harmful: false },
            { id: 'budesonide_neb', displayName: '吸入用布地奈德混悬液（普米克令舒）', indication: '雾化抗炎【审】',
                category: '呼吸', pinyin: 'budinaide', pinyinInitials: 'bdndhsy', tags: ['呼吸'], harmful: false },
            { id: 'ipratropium', displayName: '吸入用异丙托溴铵溶液（爱全乐）', indication: '雾化舒张支气管【审】',
                category: '呼吸', pinyin: 'yibingt', pinyinInitials: 'ybtxa', tags: ['呼吸'], harmful: false },
            { id: 'terbutaline_neb', displayName: '硫酸特布他林雾化溶液（博利康尼）', indication: '雾化舒张支气管【审】',
                category: '呼吸', pinyin: 'tebutalin', pinyinInitials: 'tbtl', tags: ['呼吸'], harmful: false },
            { id: 'aminophylline', displayName: '氨茶碱注射液', indication: '支气管舒张（教学慎用）【审】',
                category: '呼吸', pinyin: 'anchajian', pinyinInitials: 'acj', tags: ['呼吸'], harmful: false },
            { id: 'acetylcysteine', displayName: '乙酰半胱氨酸颗粒（富露施）', indication: '化痰【审】', category: '呼吸',
                pinyin: 'yixian', pinyinInitials: 'yxbgas', tags: ['化痰', '呼吸'], harmful: false },
            { id: 'ambroxol', displayName: '盐酸氨溴索注射液（沐舒坦）', indication: '化痰【审】', category: '呼吸',
                pinyin: 'anxiusuo', pinyinInitials: 'axs', tags: ['化痰', '呼吸'], harmful: false },
            { id: 'montelukast', displayName: '孟鲁司特钠片（顺尔宁）', indication: '哮喘维持、过敏相关【审】',
                category: '呼吸', pinyin: 'menglusite', pinyinInitials: 'mlst', tags: ['呼吸', '耳鼻喉'],
                harmful: false },
            { id: 'clonazepam', displayName: '氯硝西泮片（氯硝安定）', indication: '癫痫等；精神科相关按适应证【审】',
                category: '神经抗癫痫', pinyin: 'lvxiaoxipan', pinyinInitials: 'lnxp', tags: ['神经', '精神'],
                harmful: false },
            { id: 'diazepam_iv', displayName: '地西泮注射液（安定）', indication: '癫痫持续状态等【审】',
                category: '神经抗癫痫', pinyin: 'dixipan', pinyinInitials: 'dxp', tags: ['神经', '急诊'], harmful: false },
            { id: 'midazolam_iv', displayName: '咪达唑仑注射液（力月西）', indication: '镇静、癫痫持续状态等【审】',
                category: '神经抗癫痫', pinyin: 'midazuolun', pinyinInitials: 'mdzl', tags: ['急诊', 'ICU'],
                harmful: false },
            { id: 'valproate', displayName: '丙戊酸钠缓释片（德巴金）', indication: '抗癫痫、心境稳定【审】',
                category: '神经抗癫痫', pinyin: 'bingwusuann', pinyinInitials: 'bwsn', tags: ['神经', '精神'],
                harmful: false },
            { id: 'levetiracetam', displayName: '左乙拉西坦片（开浦兰）', indication: '抗癫痫【审】',
                category: '神经抗癫痫', pinyin: 'zuoyilaxitan', pinyinInitials: 'zylxt', tags: ['神经'], harmful: false },
            { id: 'carbamazepine', displayName: '卡马西平片（得理多）', indication: '抗癫痫、三叉神经痛等【审】',
                category: '神经抗癫痫', pinyin: 'kamaxiping', pinyinInitials: 'kmxp', tags: ['神经'], harmful: false },
            { id: 'phenytoin', displayName: '苯妥英钠片', indication: '抗癫痫【审】', category: '神经抗癫痫',
                pinyin: 'bentuoying', pinyinInitials: 'btyn', tags: ['神经'], harmful: false },
            { id: 'nimodipine', displayName: '尼莫地平片（尼膜同）', indication: '蛛网膜下腔出血后脑血管痉挛相关【审】',
                category: '神经抗癫痫', pinyin: 'nimodiping', pinyinInitials: 'nmdp', tags: ['神经外', '神经内'],
                harmful: false },
            { id: 'rtpa_note', displayName: '注射用阿替普酶', indication: '急性缺血性卒中溶栓（严格时间窗教学）【审】',
                category: '神经抗癫痫', pinyin: 'atipumei', pinyinInitials: 'atpm', tags: ['神经内'], harmful: false },
            { id: 'citicoline', displayName: '胞磷胆碱钠注射液', indication: '脑代谢辅助（证据有限教学）【审】',
                category: '神经抗癫痫', pinyin: 'baolindanjian', pinyinInitials: 'bldjn', tags: ['神经内'],
                harmful: false },
            { id: 'sertraline', displayName: '盐酸舍曲林片（左洛复）', indication: '抑郁障碍等【审】', category: '精神',
                pinyin: 'shequlin', pinyinInitials: 'sql', tags: ['精神'], harmful: false },
            { id: 'escitalopram', displayName: '草酸艾司西酞普兰片（来士普）', indication: '抑郁、焦虑障碍【审】',
                category: '精神', pinyin: 'aisi', pinyinInitials: 'asxtpl', tags: ['精神'], harmful: false },
            { id: 'fluoxetine', displayName: '盐酸氟西汀胶囊（百优解）', indication: '抑郁障碍等【审】', category: '精神',
                pinyin: 'fuxiting', pinyinInitials: 'fxt', tags: ['精神'], harmful: false },
            { id: 'mirtazapine', displayName: '米氮平片（瑞美隆）', indication: '抑郁障碍等【审】', category: '精神',
                pinyin: 'midanping', pinyinInitials: 'mdp', tags: ['精神'], harmful: false },
            { id: 'olanzapine', displayName: '奥氮平片（再普乐）', indication: '精神障碍抗精神病【审】', category: '精神',
                pinyin: 'aodanping', pinyinInitials: 'adp', tags: ['精神'], harmful: false },
            { id: 'quetiapine', displayName: '富马酸喹硫平片（思瑞康）', indication: '精神障碍抗精神病【审】',
                category: '精神', pinyin: 'kuiliuping', pinyinInitials: 'klp', tags: ['精神'], harmful: false },
            { id: 'risperidone', displayName: '利培酮片（维思通）', indication: '精神障碍抗精神病【审】', category: '精神',
                pinyin: 'lipeitong', pinyinInitials: 'lpt', tags: ['精神'], harmful: false },
            { id: 'lorazepam', displayName: '劳拉西泮片（罗拉）', indication: '焦虑、失眠、癫痫相关【审】',
                category: '精神', pinyin: 'laolaxipan', pinyinInitials: 'llxp', tags: ['精神'], harmful: false },
            { id: 'alprazolam', displayName: '阿普唑仑片（佳静安定）', indication: '焦虑相关【审】', category: '精神',
                pinyin: 'apuzuolun', pinyinInitials: 'apzl', tags: ['精神'], harmful: false },
            { id: 'haloperidol', displayName: '氟哌啶醇注射液', indication: '急性躁动等【审】', category: '精神',
                pinyin: 'fupaidingchun', pinyinInitials: 'fpdc', tags: ['精神', '急诊'], harmful: false },
            { id: 'ibuprofen', displayName: '布洛芬缓释胶囊（芬必得）', indication: '解热镇痛抗炎【审】', category: '镇痛',
                pinyin: 'buluofen', pinyinInitials: 'blf', tags: ['镇痛', '全科'], harmful: false },
            { id: 'acetaminophen', displayName: '对乙酰氨基酚片（必理通）', indication: '解热镇痛【审】', category: '镇痛',
                pinyin: 'duiyixian', pinyinInitials: 'dyxajf', tags: ['镇痛', '全科'], harmful: false },
            { id: 'diclofenac', displayName: '双氯芬酸钠缓释片（扶他林）', indication: '镇痛抗炎【审】', category: '镇痛',
                pinyin: 'shuanglvfensuan', pinyinInitials: 'slfns', tags: ['镇痛', '外科'], harmful: false },
            { id: 'tramadol', displayName: '盐酸曲马多缓释片', indication: '中重度疼痛【审】', category: '镇痛',
                pinyin: 'qumaduo', pinyinInitials: 'qmd', tags: ['镇痛', '肿瘤'], harmful: false },
            { id: 'oxycodone', displayName: '盐酸羟考酮缓释片（奥施康定）', indication: '中重度癌痛等【精麻，审】',
                category: '镇痛', pinyin: 'qiangkaotong', pinyinInitials: 'qkt', tags: ['镇痛', '肿瘤'], harmful: false },
            { id: 'fentanyl_patch', displayName: '芬太尼透皮贴剂（多瑞吉）', indication: '慢性重度疼痛【精麻，审】',
                category: '镇痛', pinyin: 'fentaini', pinyinInitials: 'ftn', tags: ['镇痛', '肿瘤'], harmful: false },
            { id: 'celecoxib', displayName: '塞来昔布胶囊（西乐葆）', indication: '镇痛抗炎【审】', category: '镇痛',
                pinyin: 'sailaixibu', pinyinInitials: 'slxb', tags: ['镇痛', '外科'], harmful: false },
            { id: 'nefopam', displayName: '盐酸奈福泮注射液', indication: '非阿片类镇痛【审】', category: '镇痛',
                pinyin: 'naifupan', pinyinInitials: 'nfp', tags: ['镇痛', '外科'], harmful: false },
            { id: 'levothyroxine', displayName: '左甲状腺素钠片（优甲乐）', indication: '甲状腺功能减退替代【审】',
                category: '内分泌甲状腺', pinyin: 'zuojiazhuang', pinyinInitials: 'zjzx', tags: ['内分泌'],
                harmful: false },
            { id: 'methimazole', displayName: '甲巯咪唑片（赛治）', indication: '抗甲状腺【审】',
                category: '内分泌甲状腺', pinyin: 'jiaqiumizuo', pinyinInitials: 'jqmz', tags: ['内分泌'],
                harmful: false },
            { id: 'propylthiouracil', displayName: '丙硫氧嘧啶片', indication: '抗甲状腺【审】',
                category: '内分泌甲状腺', pinyin: 'bingliuyang', pinyinInitials: 'blymd', tags: ['内分泌'],
                harmful: false },
            { id: 'hydrocortisone_tab', displayName: '氢化可的松片', indication: '肾上腺皮质功能减退替代【审】',
                category: '内分泌甲状腺', pinyin: 'qinghuakeds', pinyinInitials: 'qhkds', tags: ['内分泌'],
                harmful: false },
            { id: 'fludrocortisone', displayName: '氟氢可的松片', indication: '盐皮质激素替代【审】',
                category: '内分泌甲状腺', pinyin: 'fuqinkeds', pinyinInitials: 'fhkds', tags: ['内分泌'],
                harmful: false },
            { id: 'desmopressin', displayName: '醋酸去氨加压素片（弥凝）', indication: '中枢性尿崩等【审】',
                category: '内分泌甲状腺', pinyin: 'quanjia', pinyinInitials: 'qajys', tags: ['内分泌'],
                harmful: false },
            { id: 'cabergoline', displayName: '卡麦角林片', indication: '高泌乳素血症等【审】',
                category: '内分泌甲状腺', pinyin: 'kamaijiaolin', pinyinInitials: 'kmjl', tags: ['内分泌'],
                harmful: false },
            { id: 'tranexamic_acid', displayName: '氨甲环酸注射液', indication: '纤溶亢进或某些出血【审】',
                category: '血液止血', pinyin: 'anjiahuan', pinyinInitials: 'amhs', tags: ['血液', '外科'],
                harmful: false },
            { id: 'etamsylate', displayName: '酚磺乙胺注射液（止血敏）', indication: '止血辅助【审】',
                category: '血液止血', pinyin: 'fenhuang', pinyinInitials: 'fsya', tags: ['血液', '外科'],
                harmful: false },
            { id: 'aminocaproic', displayName: '氨基己酸注射液', indication: '纤溶亢进出血【审】', category: '血液止血',
                pinyin: 'anjijisuan', pinyinInitials: 'ajjs', tags: ['血液'], harmful: false },
            { id: 'tpo_agonist', displayName: '艾曲泊帕乙醇胺片（苏可欣）', indication: '血小板减少【审】',
                category: '血液止血', pinyin: 'aiqush', pinyinInitials: 'aqbp', tags: ['血液'], harmful: false },
            { id: 'rh_tpo', displayName: '注射用重组人血小板生成素', indication: '血小板减少【审】', category: '血液止血',
                pinyin: 'zhongzu', pinyinInitials: 'zxzxxbs', tags: ['血液'], harmful: false },
            { id: 'g_csf', displayName: '注射用重组人粒细胞刺激因子（惠尔血）', indication: '粒缺升白【审】',
                category: '血液止血', pinyin: 'lixibao', pinyinInitials: 'lxb', tags: ['血液', '肿瘤'],
                harmful: false },
            { id: 'epoetin', displayName: '重组人促红素注射液（益比奥）', indication: '肾性贫血等【审】',
                category: '血液止血', pinyin: 'cuhongsu', pinyinInitials: 'chs', tags: ['肾内', '血液'],
                harmful: false },
            { id: 'iron_sucrose', displayName: '蔗糖铁注射液', indication: '静脉补铁【审】', category: '血液止血',
                pinyin: 'zhetangtie', pinyinInitials: 'zst', tags: ['血液', '肾内'], harmful: false },
            { id: 'folic_acid', displayName: '叶酸片', indication: '巨幼贫、孕期补充等【审】', category: '血液止血',
                pinyin: 'yesuan', pinyinInitials: 'ys', tags: ['血液'], harmful: false },
            { id: 'vit_b12', displayName: '维生素B12注射液', indication: '巨幼贫等【审】', category: '血液止血',
                pinyin: 'weishengsuB12', pinyinInitials: 'wssb12', tags: ['血液'], harmful: false },
            { id: 'protamine', displayName: '鱼精蛋白注射液', indication: '肝素中和【审】', category: '血液止血',
                pinyin: 'yujingdanbai', pinyinInitials: 'yjdb', tags: ['血液', '心内'], harmful: false },
            { id: 'polystyrene_ca', displayName: '聚苯乙烯磺酸钙散（可立舒）', indication: '肠道除钾【审】',
                category: '肾内专科', pinyin: 'juben', pinyinInitials: 'jbx', tags: ['肾内'], harmful: false },
            { id: 'polystyrene_na', displayName: '聚苯乙烯磺酸钠', indication: '肠道除钾【审】', category: '肾内专科',
                pinyin: 'jubenna', pinyinInitials: 'jbxhsn', tags: ['肾内'], harmful: false },
            { id: 'allopurinol', displayName: '别嘌醇片', indication: '降尿酸；TLS相关【审】', category: '肾内专科',
                pinyin: 'biepiaochun', pinyinInitials: 'bpl', tags: ['肾内', '风湿'], harmful: false },
            { id: 'febuxostat', displayName: '非布司他片（优立通）', indication: '降尿酸【审】', category: '肾内专科',
                pinyin: 'feibusita', pinyinInitials: 'fbst', tags: ['肾内', '风湿'], harmful: false },
            { id: 'rasburicase', displayName: '拉布立酶', indication: '肿瘤溶解综合征等高尿酸危象的降尿酸【审】',
                category: '肾内专科', pinyin: 'labulimei', pinyinInitials: 'lblm', tags: ['肿瘤', '肾内'],
                harmful: false },
            { id: 'tolvaptan', displayName: '托伐普坦片（苏麦卡）', indication: '高容量性或SIADH等相关低钠血症等【审】',
                category: '肾内专科', pinyin: 'tuofaputan', pinyinInitials: 'tfpt', tags: ['肾内', '内分泌'],
                harmful: false },
            { id: 'sodium_zirconium', displayName: '环硅酸锆钠散（利倍卓）', indication: '高钾血症肠道除钾【审】',
                category: '肾内专科', pinyin: 'huangui', pinyinInitials: 'hgsgn', tags: ['肾内'], harmful: false },
            { id: 'sevelamer', displayName: '盐酸司维拉姆片（诺维乐）', indication: '慢性肾病高磷【审】',
                category: '肾内专科', pinyin: 'siweilamu', pinyinInitials: 'swlm', tags: ['肾内'], harmful: false },
            { id: 'calcitriol', displayName: '骨化三醇软胶囊（罗盖全）', indication: '活性维生素D，肾性骨病等【审】',
                category: '肾内专科', pinyin: 'guhuasanchun', pinyinInitials: 'ghsc', tags: ['肾内', '内分泌'],
                harmful: false },
            { id: 'cinacalcet', displayName: '盐酸西那卡塞片（盖平）', indication: '继发性甲状旁腺功能亢进【审】',
                category: '肾内专科', pinyin: 'xinakasai', pinyinInitials: 'xnks', tags: ['肾内'], harmful: false },
            { id: 'sodium_bicarb_tab', displayName: '碳酸氢钠片', indication: '代谢性酸中毒口服纠正【审】',
                category: '肾内专科', pinyin: 'tansuanqingna', pinyinInitials: 'tsqnp', tags: ['肾内'],
                harmful: false },
            { id: 'magnesium_asp', displayName: '门冬氨酸钾镁注射液（潘南金）', indication: '补钾镁（高钾场景为干扰项/有害）【审】',
                category: '肾内专科', pinyin: 'mendong', pinyinInitials: 'mdasjm', tags: ['补钾镁', '全科'],
                harmful: false },
            { id: 'adrenaline_im', displayName: '肾上腺素注射液', indication: '过敏性休克/严重喉水肿等急救【审】',
                category: '过敏急救', pinyin: 'shangxian', pinyinInitials: 'sss', tags: ['急救', '全科'],
                harmful: false },
            { id: 'diphenhydramine', displayName: '盐酸苯海拉明注射液', indication: '抗过敏【审】', category: '过敏急救',
                pinyin: 'benhai', pinyinInitials: 'bhlm', tags: ['抗过敏', '皮肤'], harmful: false },
            { id: 'loratadine', displayName: '氯雷他定片（开瑞坦）', indication: '抗组胺【审】', category: '过敏急救',
                pinyin: 'lüleitading', pinyinInitials: 'lltd', tags: ['抗过敏', '皮肤'], harmful: false },
            { id: 'cetirizine', displayName: '盐酸西替利嗪片（仙特明）', indication: '抗组胺【审】', category: '过敏急救',
                pinyin: 'xitiliqin', pinyinInitials: 'xtlq', tags: ['抗过敏', '皮肤'], harmful: false },
            { id: 'pred_topical', displayName: '卤米松乳膏（澳能）', indication: '外用糖皮质激素【审】',
                category: '过敏急救', pinyin: 'lumisong', pinyinInitials: 'lms', tags: ['皮肤'], harmful: false },
            { id: 'mupirocin', displayName: '莫匹罗星软膏（百多邦）', indication: '局部抗感染【审】', category: '过敏急救',
                pinyin: 'mopiluoxing', pinyinInitials: 'mplx', tags: ['皮肤'], harmful: false },
            { id: 'ephedrine_nasal', displayName: '盐酸麻黄碱滴鼻液', indication: '鼻出血收缩血管辅助【审】',
                category: '过敏急救', pinyin: 'mahuangjian', pinyinInitials: 'mhj', tags: ['耳鼻喉'],
                harmful: false },
            { id: 'oxymetazoline', displayName: '盐酸羟甲唑啉喷雾剂（达芬霖）', indication: '鼻塞收缩血管【审】',
                category: '过敏急救', pinyin: 'qiangjiazuolin', pinyinInitials: 'qjzl', tags: ['耳鼻喉'],
                harmful: false },
            { id: 'silver_nitrate', displayName: '硝酸银溶液', indication: '局部烧灼止血教学（耳鼻喉）【审】',
                category: '过敏急救', pinyin: 'xiaosuanyin', pinyinInitials: 'xsy', tags: ['耳鼻喉'], harmful: false },
            { id: 'atropine_iv', displayName: '硫酸阿托品注射液', indication: '心动过缓、有机磷中毒等急救【审】',
                category: '心血管', pinyin: 'atuopin', pinyinInitials: 'lsatp', tags: ['急救', '全科'], harmful: false },
            { id: 'naloxone_iv', displayName: '盐酸纳洛酮注射液', indication: '阿片类中毒拮抗【审】',
                category: '过敏急救', pinyin: 'naluotong', pinyinInitials: 'nlt', tags: ['急诊', '全科'],
                harmful: false },
            { id: 'colchicine', displayName: '秋水仙碱片', indication: '急性痛风发作【审】', category: '镇痛',
                pinyin: 'qiushuixianjian', pinyinInitials: 'qsxj', tags: ['免疫', '风湿'], harmful: false },
            { id: 'kcl_sr', displayName: '氯化钾缓释片（补达秀）', indication: '口服补钾【审】', category: '补液电解质',
                pinyin: 'luhuajia', pinyinInitials: 'lhjhs', tags: ['补钾'], harmful: false },
            { id: 'calcium_carbonate', displayName: '碳酸钙片（钙尔奇D）', indication: '补钙、磷结合辅助【审】',
                category: '补液电解质', pinyin: 'tansuangai', pinyinInitials: 'tsg', tags: ['补钙', '肾内'],
                harmful: false },
            { id: 'dobutamine_iv', displayName: '多巴酚丁胺注射液', indication: '心输出量支持、心源性休克等【审】',
                category: '心血管', pinyin: 'duobafen', pinyinInitials: 'dbfda', tags: ['心血管', 'ICU'],
                harmful: false },
            { id: 'ivig', displayName: '静注人免疫球蛋白（pH4）', indication: '免疫替代/部分自身免疫【审】',
                category: '激素免疫抑制', pinyin: 'jingzhu', pinyinInitials: 'jzrmyqdb', tags: ['免疫', '血液'],
                harmful: false },
            { id: 'benzbromarone', displayName: '苯溴马隆片（立加利仙）', indication: '促尿酸排泄【审】',
                category: '镇痛', pinyin: 'benxiu', pinyinInitials: 'bxml', tags: ['风湿'], harmful: false },
            { id: 'dabigatran', displayName: '达比加群酯胶囊（泰毕全）', indication: '口服抗凝【审】', category: '心血管',
                pinyin: 'dabijiaqun', pinyinInitials: 'dbjqz', tags: ['抗凝', '心内'], harmful: false },
            { id: 'ferrous_sulfate', displayName: '硫酸亚铁片', indication: '缺铁性贫血口服补铁【审】',
                category: '血液止血', pinyin: 'liusuanyatie', pinyinInitials: 'lsyt', tags: ['血液'], harmful: false },
            { id: 'amoxicillin', displayName: '阿莫西林胶囊（阿莫仙）', indication: '敏感菌感染【审】', category: '抗感染',
                pinyin: 'amoxilin', pinyinInitials: 'amxljn', tags: ['抗感染', '全科'], harmful: false },
            { id: 'penicillin_g', displayName: '注射用青霉素钠', indication: '敏感革兰阳性菌感染【审】',
                category: '抗感染', pinyin: 'qingmeisu', pinyinInitials: 'qmsn', tags: ['抗感染', '全科'],
                harmful: false },
            { id: 'cefixime', displayName: '头孢克肟胶囊（世福素）', indication: '呼吸道与尿路等感染【审】',
                category: '抗感染', pinyin: 'toubaokewo', pinyinInitials: 'tbkw', tags: ['抗感染', '全科'],
                harmful: false },
            { id: 'nitrofurantoin', displayName: '呋喃妥因肠溶片', indication: '下尿路感染【审】', category: '抗感染',
                pinyin: 'funantuoyin', pinyinInitials: 'fnty', tags: ['抗感染', '泌尿'], harmful: false },
            { id: 'fosfomycin', displayName: '磷霉素氨丁三醇散（美乐力）', indication: '单纯性下尿路感染【审】',
                category: '抗感染', pinyin: 'linmeisu', pinyinInitials: 'lmsa', tags: ['抗感染', '泌尿'],
                harmful: false },
            { id: 'doxycycline', displayName: '盐酸多西环素片', indication: '非典型病原体等感染【审】',
                category: '抗感染', pinyin: 'duoxihuansu', pinyinInitials: 'dxhs', tags: ['抗感染', '皮肤'],
                harmful: false },
            { id: 'smz_tmp', displayName: '复方磺胺甲噁唑片', indication: '敏感菌感染，含肺孢子菌等【审】',
                category: '抗感染', pinyin: 'huanganjia', pinyinInitials: 'ffhajez', tags: ['抗感染', '全科'],
                harmful: false },
            { id: 'ondansetron', displayName: '盐酸昂丹司琼注射液', indication: '恶心呕吐【审】', category: '消化肝病',
                pinyin: 'angdansi', pinyinInitials: 'adsq', tags: ['消化', '肿瘤'], harmful: false },
            { id: 'metoclopramide', displayName: '甲氧氯普胺片（胃复安）', indication: '恶心呕吐、胃动力【审】',
                category: '消化肝病', pinyin: 'jiayang', pinyinInitials: 'jylpa', tags: ['消化'], harmful: false },
            { id: 'famotidine', displayName: '法莫替丁片（高舒达）', indication: '抑酸、消化性溃疡与反流【审】',
                category: '消化肝病', pinyin: 'famotiding', pinyinInitials: 'fmtd', tags: ['消化'], harmful: false },
            { id: 'hydrotalcite', displayName: '铝碳酸镁咀嚼片（达喜）', indication: '胃黏膜保护、反酸【审】',
                category: '消化肝病', pinyin: 'lvtansuanmei', pinyinInitials: 'ltsm', tags: ['消化'], harmful: false },
            { id: 'bismuth_potassium', displayName: '枸橼酸铋钾胶囊（丽珠得乐）', indication: '胃黏膜保护【审】',
                category: '消化肝病', pinyin: 'juyuan', pinyinInitials: 'jysbj', tags: ['消化'], harmful: false },
            { id: 'diltiazem', displayName: '盐酸地尔硫䓬片（合心爽）', indication: '心绞痛、高血压、部分心律失常【审】',
                category: '心血管', pinyin: 'dierliuzhuo', pinyinInitials: 'delz', tags: ['心血管', '心内'],
                harmful: false },
            { id: 'verapamil', displayName: '盐酸维拉帕米片（异搏定）', indication: '室上性心律失常、心绞痛【审】',
                category: '心血管', pinyin: 'weilapami', pinyinInitials: 'wlpm', tags: ['心血管', '心内'],
                harmful: false },
            { id: 'propafenone', displayName: '盐酸普罗帕酮片（心律平）', indication: '心律失常【审】', category: '心血管',
                pinyin: 'puluopatong', pinyinInitials: 'plpt', tags: ['心血管', '心内'], harmful: false },
            { id: 'sacubitril_valsartan', displayName: '沙库巴曲缬沙坦钠片（诺欣妥）', indication: '慢性心力衰竭【审】',
                category: '心血管', pinyin: 'shakubaqu', pinyinInitials: 'skbqxst', tags: ['心血管', '心内'],
                harmful: false },
            { id: 'indapamide', displayName: '吲达帕胺片（寿比山）', indication: '高血压【审】', category: '降压',
                pinyin: 'yindapaan', pinyinInitials: 'ydpa', tags: ['降压', '心内'], harmful: false },
            { id: 'gabapentin', displayName: '加巴喷丁胶囊', indication: '神经病理性疼痛、部分癫痫【审】',
                category: '神经抗癫痫', pinyin: 'jiabapengding', pinyinInitials: 'jbpd', tags: ['神经', '镇痛'],
                harmful: false },
            { id: 'lithium', displayName: '碳酸锂片', indication: '双相障碍【审】', category: '精神', pinyin: 'tansuanli',
                pinyinInitials: 'tsl', tags: ['精神'], harmful: false },
            { id: 'flumazenil', displayName: '氟马西尼注射液', indication: '苯二氮䓬类中毒拮抗【审】',
                category: '过敏急救', pinyin: 'fumaxini', pinyinInitials: 'fmxn', tags: ['急诊'], harmful: false },
            { id: 'activated_charcoal', displayName: '药用炭片', indication: '部分经口中毒吸附【审】',
                category: '过敏急救', pinyin: 'yaoyongtan', pinyinInitials: 'yyt', tags: ['急诊'], harmful: false },
            { id: 'mecobalamin', displayName: '甲钴胺片（弥可保）', indication: '周围神经病变辅助【审】',
                category: '神经抗癫痫', pinyin: 'jiaguan', pinyinInitials: 'jga', tags: ['神经', '内分泌'],
                harmful: false },
            { id: 'vitamin_b1', displayName: '维生素B1片', indication: '维生素B1缺乏【审】', category: '补液电解质',
                pinyin: 'weishengsuB1', pinyinInitials: 'wssb1', tags: ['补液'], harmful: false },
            { id: 'tamsulosin', displayName: '盐酸坦索罗辛缓释胶囊（哈乐）', indication: '前列腺增生相关排尿症状【审】',
                category: '肾内专科', pinyin: 'tansuol', pinyinInitials: 'tslx', tags: ['泌尿'], harmful: false },
            { id: 'doxofylline', displayName: '多索茶碱注射液', indication: '支气管痉挛【审】', category: '呼吸',
                pinyin: 'duosuochajian', pinyinInitials: 'dscj', tags: ['呼吸'], harmful: false },
            { id: 'tiotropium', displayName: '噻托溴铵粉雾剂（思力华）', indication: '慢性阻塞性肺疾病维持【审】',
                category: '呼吸', pinyin: 'saituo', pinyinInitials: 'stxa', tags: ['呼吸'], harmful: false },
            { id: 'promethazine', displayName: '盐酸异丙嗪片（非那根）', indication: '过敏、镇吐【审】',
                category: '过敏急救', pinyin: 'yibingqin', pinyinInitials: 'ybq', tags: ['抗过敏', '全科'],
                harmful: false },
            { id: 'adrenaline_iv', displayName: '肾上腺素注射液（静脉）', indication: '过敏/心脏骤停【审】',
                category: '过敏急救', pinyin: 'shangxian', pinyinInitials: 'sssjm', tags: ['急救'], harmful: false },
            { id: 'glucagon_iv', displayName: '胰高血糖素注射液', indication: '低血糖急救【审】', category: '内分泌甲状腺',
                pinyin: 'yigao', pinyinInitials: 'ygt', tags: ['内分泌'], harmful: false },
            { id: 'sotalol', displayName: '盐酸索他洛尔片', indication: '心律失常【审】', category: '心血管',
                pinyin: 'suotaluoer', pinyinInitials: 'stle', tags: ['心血管'], harmful: false },
            { id: 'epoetin_alpha', displayName: '重组人促红素注射液（益比奥）', indication: '肾性贫血等【审】',
                category: '血液止血', pinyin: 'cuhongsu', pinyinInitials: 'chs', tags: ['肾内', '血液'],
                harmful: false }
        ];

        const DEVICES = [
            { id: 'monitor_multi', displayName: '多参数监护仪（心电监护）', purpose: '连续监测心电、血氧、血压、呼吸',
                category: '监护', pinyinInitials: 'dcsjhy', timeCost: 5, harmful: false },
            { id: 'ecg_machine', displayName: '心电图机（ECG）', purpose: '记录体表心电图，筛查心律失常/缺血/高钾改变',
                category: '监护', pinyinInitials: 'xdtj', timeCost: 10, harmful: false },
            { id: 'defib', displayName: '体外除颤仪（除颤仪）', purpose: '心室颤动等电除颤与抢救', category: '急救',
                pinyinInitials: 'ccwy', timeCost: 15, harmful: false },
            { id: 'ventilator_invasive', displayName: '有创呼吸机（呼吸机）', purpose: '建立人工气道后机械通气',
                category: '呼吸', pinyinInitials: 'hxj', timeCost: 30, harmful: false },
            { id: 'ventilator_niv', displayName: '无创呼吸机（无创通气）', purpose: '经鼻面罩辅助通气【审】',
                category: '呼吸', pinyinInitials: 'wchxj', timeCost: 20, harmful: false },
            { id: 'oxygen_therapy', displayName: '氧气吸入装置（吸氧）', purpose: '鼻导管或面罩给氧', category: '呼吸',
                pinyinInitials: 'xy', timeCost: 5, harmful: false },
            { id: 'suction', displayName: '负压吸引器（吸痰器）', purpose: '清除气道分泌物', category: '呼吸',
                pinyinInitials: 'fyxyq', timeCost: 10, harmful: false },
            { id: 'infusion_pump', displayName: '输液泵', purpose: '精确控制静脉输液速度', category: '输液',
                pinyinInitials: 'syb', timeCost: 5, harmful: false },
            { id: 'syringe_pump', displayName: '微量注射泵（微量泵）', purpose: '精确输注血管活性药等', category: '输液',
                pinyinInitials: 'wlb', timeCost: 5, harmful: false },
            { id: 'glucometer', displayName: '快速血糖仪（指尖血糖）', purpose: '床旁测毛细血管血糖', category: '检查',
                pinyinInitials: 'ksxty', timeCost: 5, harmful: false },
            { id: 'hd_machine', displayName: '血液透析机（血透机）', purpose: '血液透析治疗急慢性肾衰竭、高钾等【审】',
                category: '透析', pinyinInitials: 'xytxj', timeCost: 30, harmful: false },
            { id: 'pd_system', displayName: '腹膜透析装置（腹透）', purpose: '腹膜透析相关操作与评估【审】',
                category: '透析', pinyinInitials: 'fmtxzz', timeCost: 25, harmful: false },
            { id: 'catheter_kit', displayName: '导尿包（留置导尿）', purpose: '解除急性尿潴留、监测尿量', category: '操作',
                pinyinInitials: 'dnb', timeCost: 15, harmful: false },
            { id: 'urine_monitor', displayName: '尿量监测装置（尿量监测）', purpose: '危重/横纹肌溶解等精确记尿量',
                category: '监护', pinyinInitials: 'nljc', timeCost: 5, harmful: false },
            { id: 'nebulizer', displayName: '雾化器', purpose: '雾化吸入支气管舒张剂等', category: '呼吸',
                pinyinInitials: 'whq', timeCost: 10, harmful: false },
            { id: 'ent_pack', displayName: '前鼻孔填塞包（鼻腔填塞）', purpose: '鼻出血止血【审】', category: '操作',
                pinyinInitials: 'qbktsb', timeCost: 15, harmful: false },
            { id: 'laryngoscope', displayName: '喉镜与气管插管器械（插管器械）', purpose: '困难气道/喉梗阻时建立气道【审】',
                category: '急救', pinyinInitials: 'qgcg', timeCost: 20, harmful: false },
            { id: 'surgical_tray', displayName: '急诊清创缝合包', purpose: '清创、简单缝合', category: '操作',
                pinyinInitials: 'qcfh', timeCost: 20, harmful: false },
            { id: 'portable_us', displayName: '床旁超声仪（床旁超声）', purpose: '床旁评估积液、心脏、血管等【审】',
                category: '检查', pinyinInitials: 'cpcshy', timeCost: 15, harmful: false },
            { id: 'endoscope_gastroscope', displayName: '电子胃镜（胃镜）', purpose: '上消化道出血诊治（需内镜团队）【审】',
                category: '内镜', pinyinInitials: 'wj', timeCost: 30, harmful: false },
            { id: 'endoscope_broncho', displayName: '支气管镜（支纤镜）', purpose: '气道评估与灌洗等【审】',
                category: '内镜', pinyinInitials: 'zqg', timeCost: 30, harmful: false },
            { id: 'crash_cart', displayName: '抢救车', purpose: '集中存放抢救药品与器械', category: '急救',
                pinyinInitials: 'qjc', timeCost: 5, harmful: false },
            { id: 'bp_monitor', displayName: '电子血压计', purpose: '测量血压', category: '检查', pinyinInitials: 'xyji',
                timeCost: 5, harmful: false },
            { id: 'pulse_oximeter', displayName: '指脉氧仪（血氧仪）', purpose: '无创血氧饱和度', category: '检查',
                pinyinInitials: 'xyy', timeCost: 5, harmful: false },
            { id: 'temporary_pacer', displayName: '临时起搏器（体外起搏）', purpose: '严重缓慢性心律失常过渡【审】',
                category: '急救', pinyinInitials: 'lsqbq', timeCost: 25, harmful: false },
            { id: 'blood_warmer', displayName: '血液加温输液装置', purpose: '大量输血/补液时加温', category: '输液',
                pinyinInitials: 'jzwz', timeCost: 10, harmful: false },
            { id: 'isolation_kit', displayName: '保护性隔离用物', purpose: '粒缺患者保护性隔离【审】', category: '操作',
                pinyinInitials: 'bhxgl', timeCost: 10, harmful: false }
        ];

        const CHECKS = [
            { id: 'ua', displayName: '尿常规（UA）', timeCost: 15, category: 'lab', pinyinInitials: 'ncg' },
            { id: 'cbc', displayName: '血常规（CBC）', timeCost: 15, category: 'lab', pinyinInitials: 'xcg' },
            { id: 'renal', displayName: '肾功能（BUN/Cr）', timeCost: 20, category: 'lab', pinyinInitials: 'sg' },
            { id: 'bun', displayName: '肾功能（BUN/Cr）', timeCost: 20, category: 'lab', pinyinInitials: 'sg' },
            { id: 'egfr', displayName: '估算肾小球滤过率（eGFR）', timeCost: 20, category: 'lab', pinyinInitials: 'gsq' },
            { id: 'cmp', displayName: '电解质面板（电解质）', timeCost: 20, category: 'lab', pinyinInitials: 'djz' },
            { id: 'electrolytes', displayName: '电解质面板（电解质）', timeCost: 20, category: 'lab',
                pinyinInitials: 'djz' },
            { id: 'abg', displayName: '动脉血气分析（ABG）', timeCost: 15, category: 'lab', pinyinInitials: 'dmxq' },
            { id: 'ecg', displayName: '心电图（ECG）', timeCost: 10, category: 'imaging', pinyinInitials: 'xdt' },
            { id: 'cxr', displayName: '胸部 X 线摄影（胸片）', timeCost: 15, category: 'imaging', pinyinInitials: 'xp' },
            { id: 'ct', displayName: '计算机断层扫描（CT）', timeCost: 25, category: 'imaging', pinyinInitials: 'ct' },
            { id: 'head_ct', displayName: '头颅计算机断层扫描（头颅 CT）', timeCost: 25, category: 'imaging',
                pinyinInitials: 'tlct' },
            { id: 'abd_ct', displayName: '腹部计算机断层扫描（腹部 CT）', timeCost: 30, category: 'imaging',
                pinyinInitials: 'fbct' },
            { id: 'neck_ct', displayName: '颈部计算机断层扫描（颈部 CT）', timeCost: 25, category: 'imaging',
                pinyinInitials: 'jbct' },
            { id: 'mri', displayName: '磁共振成像（MRI）', timeCost: 30, category: 'imaging', pinyinInitials: 'mri' },
            { id: 'us_abd', displayName: '腹部超声检查（腹部 US）', timeCost: 20, category: 'imaging',
                pinyinInitials: 'fbc' },
            { id: 'us_renal', displayName: '肾脏超声检查（肾脏 US）', timeCost: 20, category: 'imaging',
                pinyinInitials: 'szc' },
            { id: 'us_thyroid', displayName: '甲状腺超声检查（甲状腺 US）', timeCost: 20, category: 'imaging',
                pinyinInitials: 'jzx' },
            { id: 'ck', displayName: '肌酸激酶（CK）', timeCost: 25, category: 'lab', pinyinInitials: 'jqs' },
            { id: 'ctn', displayName: '肌钙蛋白（cTn）', timeCost: 20, category: 'lab', pinyinInitials: 'jg' },
            { id: 'bnp', displayName: '脑钠肽（BNP）', timeCost: 20, category: 'lab', pinyinInitials: 'bnt' },
            { id: 'd_dimer', displayName: 'D-二聚体（D-dimer）', timeCost: 20, category: 'lab', pinyinInitials: 'det' },
            { id: 'hba1c', displayName: '糖化血红蛋白（HbA1c）', timeCost: 20, category: 'lab', pinyinInitials: 'thxh' },
            { id: 'glu', displayName: '血糖（Glu）', timeCost: 5, category: 'lab', pinyinInitials: 'xt' },
            { id: 'ketone', displayName: '血酮体（酮体）', timeCost: 15, category: 'lab', pinyinInitials: 'xtt' },
            { id: 'tsh', displayName: '促甲状腺激素（TSH）', timeCost: 20, category: 'lab', pinyinInitials: 'cjj' },
            { id: 'ft4', displayName: '游离甲状腺素（FT4）', timeCost: 20, category: 'lab', pinyinInitials: 'yljzx' },
            { id: 'anca', displayName: '抗中性粒细胞胞质抗体（ANCA）', timeCost: 30, category: 'lab',
                pinyinInitials: 'kzx' },
            { id: 'anti_gbm', displayName: '抗肾小球基底膜抗体（抗 GBM）', timeCost: 30, category: 'lab',
                pinyinInitials: 'kgbm' },
            { id: 'ana', displayName: '抗核抗体（ANA）', timeCost: 25, category: 'lab', pinyinInitials: 'kh' },
            { id: 'ctpa', displayName: '计算机断层肺动脉造影（CTPA）', timeCost: 30, category: 'imaging',
                pinyinInitials: 'ctpa' },
            { id: 'mrcp', displayName: '磁共振胰胆管成像（MRCP）', timeCost: 30, category: 'imaging',
                pinyinInitials: 'mrcp' },
            { id: 'coag', displayName: '凝血功能（凝血）', timeCost: 20, category: 'lab', pinyinInitials: 'nx' },
            { id: 'crp', displayName: 'C反应蛋白（CRP）', timeCost: 15, category: 'lab', pinyinInitials: 'crp' },
            { id: 'lip', displayName: '血脂面板（血脂）', timeCost: 20, category: 'lab', pinyinInitials: 'xz' },
            { id: 'amy', displayName: '血淀粉酶（AMY）', timeCost: 20, category: 'lab', pinyinInitials: 'xdfm' },
            { id: 'lipase', displayName: '脂肪酶（LPS）', timeCost: 20, category: 'lab', pinyinInitials: 'zfm' },
            { id: 'hepatic', displayName: '肝功能（肝功）', timeCost: 20, category: 'lab', pinyinInitials: 'gg' },
            { id: 'spo2', displayName: '脉搏血氧饱和度（SpO2）', timeCost: 5, category: 'lab', pinyinInitials: 'sp' },
            { id: 'bp', displayName: '血压测量（BP）', timeCost: 5, category: 'lab', pinyinInitials: 'xy' },
            { id: 'plasma_osmo', displayName: '血浆渗透压（渗透压）', timeCost: 25, category: 'lab',
                pinyinInitials: 'xjst' },
            { id: 'uric_acid', displayName: '血尿酸（UA）', timeCost: 20, category: 'lab', pinyinInitials: 'xns' },
            { id: 'marrow', displayName: '骨髓穿刺检查（骨穿）', timeCost: 40, category: 'lab', pinyinInitials: 'gc' },
            { id: 'eeg', displayName: '脑电图（EEG）', timeCost: 30, category: 'imaging', pinyinInitials: 'ndt' },
            { id: 'hcg', displayName: '人绒毛膜促性腺激素（HCG）', timeCost: 10, category: 'lab', pinyinInitials: 'hcg' },
            { id: 'hiv_screen', displayName: '人类免疫缺陷病毒筛查（HIV 筛查）', timeCost: 20, category: 'lab',
                pinyinInitials: 'hiv' },
            { id: 'axr', displayName: '腹部 X 线摄影（腹平片）', timeCost: 15, category: 'imaging', pinyinInitials: 'fpp' },
            { id: 'pt_inr', displayName: '凝血酶原时间/国际标准化比值（PT/INR）', timeCost: 20, category: 'lab',
                pinyinInitials: 'ptinr' },
            { id: 'ferritin', displayName: '血清铁蛋白（SF）', timeCost: 20, category: 'lab', pinyinInitials: 'xqt' },
            { id: 'serum_iron', displayName: '血清铁（SI）', timeCost: 20, category: 'lab', pinyinInitials: 'xqtie' },
            { id: 'lf_panel', displayName: '肝功能（肝功）', timeCost: 20, category: 'lab', pinyinInitials: 'gg' },
            { id: 'trop', displayName: '肌钙蛋白（cTn）', timeCost: 20, category: 'lab', pinyinInitials: 'jg' },
            { id: 'chest_ct', displayName: '胸部计算机断层扫描（胸部 CT）', timeCost: 30, category: 'imaging',
                pinyinInitials: 'xbct' },
            { id: 'urine_protein', displayName: '尿蛋白定量（24h 尿蛋白）', timeCost: 30, category: 'lab',
                pinyinInitials: 'ndb' },
            { id: 'albumin', displayName: '血清白蛋白（Alb）', timeCost: 20, category: 'lab', pinyinInitials: 'xqb' },
            { id: 'culture_blood', displayName: '血培养（血培养）', timeCost: 30, category: 'lab', pinyinInitials: 'xpy' },
            { id: 'culture_sputum', displayName: '痰培养（痰培养）', timeCost: 30, category: 'lab',
                pinyinInitials: 'tpy' },
            { id: 'gas_stool', displayName: '粪便隐血试验（FOBT）', timeCost: 15, category: 'lab', pinyinInitials: 'fbyx' },
            { id: 'complement', displayName: '补体（C3/C4）', timeCost: 25, category: 'lab', pinyinInitials: 'bt' },
            { id: 'colonoscopy', displayName: '结肠镜检查（肠镜）', timeCost: 40, category: 'imaging',
                pinyinInitials: 'cj' }
        ];

        // ========== STATE ==========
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
        let gameState = {
            screen: 'menu',
            caseDataLoaded: false,
            mode: null,
            difficulty: 'normal',
            department: 'nephrology',
            shiftNumber: 1,
            shiftType: 'day',
            gameMinutes: 0,
            startMinutes: 8 * 60,
            endMinutes: 17 * 60,
            slotCap: 12,
            patients: [],
            selectedPatientId: null,
            notifications: [],
            extractedNotifId: null,
            shiftRating: 100,
            score: 0,
            criticalDeaths: 0,
            wrongDiagnoses: 0,
            wrongTreatments: 0,
            deaths: 0,
            leftAgainstAdvice: 0,
            unstableDischarges: 0,
            harmfulExtras: 0,
            suboptimalExtras: 0,
            correctDiagnoses: 0,
            correctTreatments: 0,
            stabilizedCriticals: 0,
            successfulConsults: 0,
            unstablePrognosisCount: 0,
            usedHints: false,
            runFlags: { usedHints: false },
            handoffTips: [],
            totalDeaths: 0,
            endlessBestShifts: 0,
            currentLevelStars: 0,
            unlockedLevels: ['L01'],
            levelStars: {},
            saveData: null,
            pendingConsult: null,
            pendingDischargeId: null,
            pendingFullChartId: null,
            overtimeActive: false,
            overtimeMinutes: 0,
            criticalSpawned: 0,
            usedCaseIds: new Set(),
            scheduledEvents: [],
            waitingQueue: [],
            followups: [],
            settings: {
                hintsEnabled: false,
                abbrevTipsEnabled: true,
                sfx: true,
                music: false,
                reduceMotion: false,
                notifAutoDismissSec: 8,
                fontScale: 100,
                keepUnreadInStack: false
            },
            usedHintsThisShift: false,
            notifQueue: [],
            encyclopedia: {},
            activeRunSnapshot: null,
            endedEarly: false
        };

        function getDeptName(id) {
            const d = DEPARTMENTS.find(d => d.id === id);
            return d ? d.name : id;
        }

        function getDeptShortName(id) {
            const d = DEPARTMENTS.find(d => d.id === id);
            return d ? d.shortName : id;
        }

        function getDifficultyMultiplier(diff) {
            const map = { easy: 0.8, normal: 1.0, hard: 1.1, hell: 1.25 };
            return map[diff] || 1.0;
        }

        function getDifficultyName(diff) {
            return { easy: '简单', normal: '普通', hard: '困难', hell: '地狱' }[diff] || '普通';
        }

        function getTimeMultiplier(diff) {
            const map = { easy: 0.8, normal: 1.0, hard: 1.1, hell: 1.25 };
            return map[diff] || 1.0;
        }

        function getDeathCountdown(diff) {
            const map = { easy: 90, normal: 70, hard: 55, hell: 40 };
            return map[diff] || 70;
        }

        function getDeteriorationMultiplier(diff) {
            const map = { easy: 0.5, normal: 1.0, hard: 1.5, hell: 2.0 };
            return map[diff] || 1.0;
        }

        function getDiagnosisOptionCount(diff) {
            const map = { easy: 3, normal: 4, hard: 5, hell: 5 };
            return map[diff] || 4;
        }

        function getShiftRange(type) {
            if (type === 'day') return { start: 8 * 60, end: 17 * 60 };
            return { start: 17 * 60, end: 8 * 60 + 24 * 60 };
        }

        function formatTime(minutes) {
            const absMin = ((Math.floor(minutes) % (24 * 60)) + 24 * 60) % (24 * 60);
            const h = Math.floor(absMin / 60);
            const m = Math.floor(absMin % 60);
            return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
        }

        function getSeverityTier(complexity) {
            if (complexity >= -15) return 0;
            if (complexity >= -30) return 1;
            if (complexity >= -50) return 2;
            if (complexity >= -70) return 3;
            if (complexity >= -90) return 4;
            return 5;
        }

        function getDisplayFace(faceId, tier) {
            if (faceId) return faceId;
            if (tier <= 0) return 'F0';
            if (tier === 1) return 'F1';
            if (tier === 2) return 'F2';
            if (tier === 3) return 'F3';
            if (tier === 4) return 'F4';
            return 'F5';
        }

        function getSlotLabel(slotKey) {
            if (!slotKey) return '值班区';
            if (slotKey.startsWith('op-')) {
                return (gameState.shiftType === 'night' ? '急诊留观' : '门诊') + slotKey.replace('op-', '');
            }
            if (slotKey.startsWith('wd-')) return '病房' + slotKey.replace('wd-', '') + '床';
            return slotKey;
        }

        function getDeptPrimaryName(deptId) {
            const map = { urology: '泌尿外科', general_surgery: '普外科', general_internal: '普内科',
                pulmonology: '呼吸内科', cardiology: '心内科', nephrology: '肾内科', neurology: '神经内科',
                neurosurgery: '神经外科', endocrinology: '内分泌科', gastroenterology: '消化内科', oncology: '肿瘤科',
                immunology: '免疫科', ent: '耳鼻喉科', dermatology: '皮肤科', hematology: '血液科', psychiatry: '精神科',
                hepatobiliary: '肝胆内科'
            };
            return map[deptId] || deptId;
        }

        function makeUid() {
            return 'p_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
        }

        function getCasePool(deptId) {
            return (window.CASES_DATA && window.CASES_DATA[deptId]) || [];
        }

        function getRandomCase(deptId, excludeIds) {
            const pool = getCasePool(deptId).filter(c => !excludeIds || !excludeIds.has(c.id));
            if (pool.length === 0) return null;
            return pool[Math.floor(Math.random() * pool.length)];
        }

        function getCaseById(caseId) {
            if (!window.CASES_DATA) return null;
            for (const dept in window.CASES_DATA) {
                const found = window.CASES_DATA[dept].find(c => c.id === caseId);
                if (found) return found;
            }
            return null;
        }

        function getDiagnosisOptionsForDifficulty(caseData, difficulty) {
            const correctOpt = caseData.diagnosisOptions.find(o => o.correct);
            const others = caseData.diagnosisOptions.filter(o => !o.correct);
            const count = getDiagnosisOptionCount(difficulty);
            const neededOthers = count - 1;
            let selectedOthers = others.slice(0, neededOthers);
            return [correctOpt, ...selectedOthers];
        }

        function isDeferredCareCase(caseData) {
            return !(caseData?.correctDrugIds || []).length &&
                !(caseData?.correctDeviceIds || []).length;
        }

        function getShortDrugChoices(caseData) {
            const correctIds = caseData.correctDrugIds || [];
            const decoyIds = caseData.decoyDrugIds || [];
            const choices = [];
            correctIds.forEach(id => {
                const d = DRUGS.find(d => d.id === id);
                if (d) choices.push({ id: d.id, label: d.displayName, quality: 'correct' });
            });
            decoyIds.forEach(id => {
                const d = DRUGS.find(d => d.id === id);
                if (d) choices.push({ id: d.id, label: d.displayName, quality: 'harmful' });
            });
            // Add generic decoys to reach at least 4 or add "暂不开药"
            const extraDecoys = DRUGS.filter(d => !choices.find(c => c.id === d.id) && d.harmful !== true).slice(0,
                4);
            if (isDeferredCareCase(caseData)) {
                choices.push({ id: 'no_drug', label: '暂不开药，完善检查并请专科评估', quality: 'correct' });
            }
            extraDecoys.forEach(d => {
                if (!choices.find(c => c.id === d.id) && choices.length < 6) {
                    choices.push({ id: d.id, label: d.displayName, quality: 'suboptimal' });
                }
            });
            // ensure at least 4
            while (choices.length < 4) {
                const d = DRUGS[Math.floor(Math.random() * DRUGS.length)];
                if (!choices.find(c => c.id === d.id)) {
                    choices.push({ id: d.id, label: d.displayName, quality: 'suboptimal' });
                }
            }
            return choices;
        }

        function getShortDeviceChoices(caseData) {
            const correctIds = caseData.correctDeviceIds || [];
            const choices = [];
            correctIds.forEach(id => {
                const d = DEVICES.find(d => d.id === id);
                if (d) choices.push({ id: d.id, label: d.displayName, quality: 'correct' });
            });
            const extraDevices = DEVICES.filter(d => !choices.find(c => c.id === d.id)).slice(0, 5);
            extraDevices.forEach(d => {
                if (choices.length < 6) choices.push({ id: d.id, label: d.displayName, quality: 'suboptimal' });
            });
            while (choices.length < 4 && DEVICES.length > choices.length) {
                const d = DEVICES[Math.floor(Math.random() * DEVICES.length)];
                if (!choices.find(c => c.id === d.id)) choices.push({ id: d.id, label: d.displayName,
                    quality: 'suboptimal' });
            }
            return choices;
        }

        function escapeHtml(value) {
            return String(value ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function prefersReducedMotion() {
            return gameState.settings.reduceMotion ||
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        }

        function applyStaggerEntrance(root, selector, maxItems = 8) {
            if (!root || prefersReducedMotion()) return;
            const items = Array.from(root.querySelectorAll(selector)).slice(0, maxItems);
            items.forEach((item, index) => {
                item.style.setProperty('--stagger-index', String(index));
                item.classList.add('stagger-enter');
                item.addEventListener('animationend', () => {
                    item.classList.remove('stagger-enter');
                    item.style.removeProperty('--stagger-index');
                }, { once: true });
            });
        }

        function applyMotionPreference() {
            document.documentElement.classList.toggle('reduce-motion', !!gameState.settings.reduceMotion);
        }

        function getCorrectTreatmentText(caseData) {
            const names = [];
            (caseData.correctDrugIds || []).forEach(id => {
                const drug = DRUGS.find(item => item.id === id);
                if (drug && !names.includes(drug.displayName)) names.push(drug.displayName);
            });
            (caseData.correctDeviceIds || []).forEach(id => {
                const device = DEVICES.find(item => item.id === id);
                if (device && !names.includes(device.displayName)) names.push(device.displayName);
            });
            return names.length ? names.join('；') : '暂不开药';
        }

        function getCorrectDiagnosisText(caseData) {
            const option = (caseData.diagnosisOptions || []).find(item => item.correct);
            return option ? option.label : (caseData.title || '未知诊断');
        }

        const audioEngine = {
            context: null,
            master: null,
            musicGain: null,
            musicSource: null,
            ensure() {
                if (this.context) {
                    if (this.context.state === 'suspended') this.context.resume();
                    return this.context;
                }
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (!AudioContextClass) return null;
                this.context = new AudioContextClass();
                this.master = this.context.createGain();
                this.master.gain.value = 0.8;
                this.master.connect(this.context.destination);
                return this.context;
            },
            tone(frequency, duration = 0.04, volume = 0.045, type = 'sine') {
                if (!gameState.settings.sfx) return;
                const context = this.ensure();
                if (!context) return;
                const oscillator = context.createOscillator();
                const gain = context.createGain();
                const now = context.currentTime;
                oscillator.type = type;
                oscillator.frequency.setValueAtTime(frequency, now);
                gain.gain.setValueAtTime(0.0001, now);
                gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
                oscillator.connect(gain);
                gain.connect(this.master);
                oscillator.start(now);
                oscillator.stop(now + duration + 0.02);
            },
            button() {
                this.tone(520, 0.04, 0.035, 'triangle');
            },
            notification(type) {
                const frequency = {
                    admit: 660,
                    change: 390,
                    followup: 780,
                    lab: 520
                }[type] || 500;
                this.tone(frequency, type === 'change' ? 0.09 : 0.06, 0.05, 'sine');
            },
            startMusic() {
                if (!gameState.settings.music) return;
                const context = this.ensure();
                if (!context || this.musicSource) return;
                const frameCount = context.sampleRate * 2;
                const buffer = context.createBuffer(1, frameCount, context.sampleRate);
                const data = buffer.getChannelData(0);
                let last = 0;
                for (let i = 0; i < frameCount; i++) {
                    const white = Math.random() * 2 - 1;
                    last = last * 0.985 + white * 0.015;
                    data[i] = last;
                }
                const source = context.createBufferSource();
                const filter = context.createBiquadFilter();
                const gain = context.createGain();
                source.buffer = buffer;
                source.loop = true;
                filter.type = 'lowpass';
                filter.frequency.value = 420;
                gain.gain.value = 0.014;
                source.connect(filter);
                filter.connect(gain);
                gain.connect(this.master);
                source.start();
                this.musicSource = source;
                this.musicGain = gain;
            },
            stopMusic() {
                if (this.musicSource) {
                    try {
                        this.musicSource.stop();
                    } catch (error) {
                        console.warn('停止音乐失败', error);
                    }
                }
                this.musicSource = null;
                this.musicGain = null;
            }
        };

        document.addEventListener('click', (event) => {
            const button = event.target.closest('button');
            if (!button || button.disabled) return;
            audioEngine.button();
            if (gameState.settings.music && !audioEngine.musicSource) {
                audioEngine.startMusic();
            }
        });

        // ========== NOTIFICATION SYSTEM ==========
        function pushNotification(type, patientId, slotKey, text) {
            const patient = gameState.patients.find(p => p.uid === patientId);
            const name = patient ? patient.name : '未知患者';
            const slotLabel = slotKey ? getSlotLabel(slotKey) : '';
            const notif = {
                id: 'notif_' + Date.now() + '_' + Math.random(),
                type,
                patientId,
                slotKey,
                name,
                text,
                time: formatTime(gameState.gameMinutes),
                createdAt: Date.now(),
                autoDismiss: true,
                extracted: false
            };
            gameState.notifications.unshift(notif);
            if (gameState.notifications.length > 6) {
                gameState.notifications = gameState.notifications.slice(0, 6);
            }
            renderNotifications();
            audioEngine.notification(type);
            scheduleNotifDismiss(notif.id);
        }

        function scheduleNotifDismiss(notifId) {
            const notif = gameState.notifications.find(n => n.id === notifId);
            if (!notif) return;
            let delay = (gameState.settings.notifAutoDismissSec || 8) * 1000;
            if (notif.type === 'change') {
                delay = Math.max(delay, 12000);
            }
            setTimeout(() => {
                const n = gameState.notifications.find(nn => nn.id === notifId);
                if (n && !n.extracted && gameState.screen === 'game') {
                    dismissNotification(notifId, false);
                }
            }, delay);
        }

        function dismissNotification(notifId, jumpToPatient) {
            const idx = gameState.notifications.findIndex(n => n.id === notifId);
            if (idx === -1) return;
            const notif = gameState.notifications[idx];
            gameState.notifications.splice(idx, 1);
            if (gameState.extractedNotifId === notifId) {
                gameState.extractedNotifId = null;
            }
            if (jumpToPatient && notif.patientId) {
                selectPatient(notif.patientId, notif.slotKey);
            }
            renderNotifications();
            renderHUD();
            if (gameState.screen === 'game') saveGame();
        }

        function renderNotifications() {
            const container = document.getElementById('notifStack');
            if (!container) return;
            const visible = gameState.notifications.slice(0, 3);
            const extra = gameState.notifications.length - 3;
            let html = '';
            visible.forEach((n, idx) => {
                const isExtracted = gameState.extractedNotifId === n.id;
                let extraClass = '';
                if (idx === 1 && !gameState.extractedNotifId) extraClass = 'notif-stack-1';
                if (idx === 2 && !gameState.extractedNotifId) extraClass = 'notif-stack-2';
                if (isExtracted) extraClass = 'extracted';
                const iconColor = { admit: 'var(--notif-admit)', change: 'var(--notif-change)',
                    followup: 'var(--notif-followup)', lab: 'var(--notif-lab)' } [n.type] || 'var(--muted)';
                const tagName = { admit: '新患者入院', change: '患者情况变化', followup: '患者复诊', lab: '检查完毕' } [
                    n.type
                ] || n.type;
                const iconChar = { admit: '入', change: '变', followup: '诊', lab: '检' } [n.type] || '信';
                html += `<div class="notification-card ${extraClass}" data-notif-id="${n.id}" style="cursor:pointer;">
          <div class="notif-icon" style="background:${iconColor};font-size:14px;">${iconChar}</div>
          <div class="notif-body">
            <span class="notif-tag" style="color:${iconColor};">${tagName}</span>
            <div class="notif-name">${n.name} · ${getSlotLabel(n.slotKey)}</div>
            <div class="notif-text">${n.text}</div>
          </div>
          <div class="notif-time">${n.time}</div>
        </div>`;
            });
            if (extra > 0) {
                html += `<div class="notif-more-badge">+${extra}</div>`;
            }
            container.innerHTML = html;
            // bind click
            container.querySelectorAll('.notification-card').forEach(el => {
                el.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const nid = el.dataset.notifId;
                    handleNotifClick(nid);
                });
            });
        }

        function handleNotifClick(notifId) {
            const notif = gameState.notifications.find(n => n.id === notifId);
            if (!notif) return;
            if (gameState.extractedNotifId === notifId) {
                // second click: jump and remove
                dismissNotification(notifId, true);
            } else {
                // first click: extract
                if (gameState.extractedNotifId) {
                    const old = gameState.notifications.find(n => n.id === gameState.extractedNotifId);
                    if (old) old.extracted = false;
                }
                notif.extracted = true;
                gameState.extractedNotifId = notifId;
                renderNotifications();
            }
        }

        // ========== ENCYCLOPEDIA ==========
        function getBaseCaseId(patientOrCase) {
            if (!patientOrCase) return '';
            if (patientOrCase.baseCaseId) return patientOrCase.baseCaseId;
            if (patientOrCase.caseData?.baseCaseId) return patientOrCase.caseData.baseCaseId;
            if (patientOrCase.caseData?.id) return patientOrCase.caseData.id.split('__')[0];
            if (patientOrCase.caseId) return patientOrCase.caseId.split('__')[0];
            if (patientOrCase.id) return patientOrCase.id.split('__')[0];
            return '';
        }

        function recordEncyclopediaEntry(patient) {
            const baseCaseId = getBaseCaseId(patient);
            if (!baseCaseId) return;
            const caseData = patient.caseData;
            const variantId = patient.caseId || caseData.id;
            const correctDiagnosis = getCorrectDiagnosisText(caseData);
            const correctTreatment = getCorrectTreatmentText(caseData);
            let entry = gameState.encyclopedia[baseCaseId];
            if (!entry) {
                entry = { seenVariantIds: [], records: [] };
                gameState.encyclopedia[baseCaseId] = entry;
            }
            if (!entry.seenVariantIds.includes(variantId)) {
                entry.seenVariantIds.push(variantId);
            }
            const latest = entry.records[entry.records.length - 1];
            const isSame = latest &&
                latest.correctDiagnosis === correctDiagnosis &&
                latest.correctTreatment === correctTreatment;
            if (!latest) {
                entry.records.push({ kind: 'initial', correctDiagnosis, correctTreatment });
            } else if (patient.isFollowup && !isSame) {
                entry.records = [
                    {
                        kind: 'previous',
                        correctDiagnosis: latest.correctDiagnosis,
                        correctTreatment: latest.correctTreatment,
                        variantId: latest.variantId || variantId
                    },
                    { kind: 'followup', correctDiagnosis, correctTreatment, variantId }
                ];
            } else if (!patient.isFollowup && !isSame) {
                entry.records.push({ kind: 'initial', correctDiagnosis, correctTreatment, variantId });
            }
            saveGame();
        }

        function getCaseForEncyclopediaEntry(entryId) {
            return getCaseById(entryId) || getCaseById(String(entryId).split('__')[0]);
        }

        function getVariantLabel(variantId, baseCaseId) {
            if (variantId === baseCaseId) return '原病例';
            const match = String(variantId).match(/__v(\d+)$/);
            return match ? '变体 ' + match[1] : '变体';
        }

        function openEncyclopediaEntry(baseCaseId) {
            const entry = gameState.encyclopedia[baseCaseId];
            if (!entry) return;
            const variants = entry.seenVariantIds.length ? entry.seenVariantIds : [baseCaseId];
            let activeVariant = variants[0];

            function renderEntry(modalBody) {
                const caseData = getCaseForEncyclopediaEntry(activeVariant);
                if (!caseData) {
                    modalBody.innerHTML = '<div class="empty-state">病例资料已不可用。</div>';
                    return;
                }
                let html = `<div class="variant-switch">`;
                variants.forEach(id => {
                    html += `<button class="${id === activeVariant ? 'selected' : ''}" data-variant-id="${escapeHtml(id)}">${escapeHtml(getVariantLabel(id, baseCaseId))}</button>`;
                });
                html += `</div><div class="narrative-title">${escapeHtml(caseData.title)}</div>
                    <p style="font-size:12px;color:var(--muted);margin-bottom:8px;">${getDeptName(caseData.department)} · ${escapeHtml(caseData.sex === 'female' ? '女性' : '男性')} · ${caseData.ageRange?.[0] ?? ''}–${caseData.ageRange?.[1] ?? ''} 岁</p>
                    <div class="info-block"><h4>主诉</h4><p>${escapeHtml(caseData.formalChart?.chiefComplaintFormal || caseData.chiefComplaint || caseData.title)}</p></div>
                    <div class="info-block"><h4>门诊摘要</h4><p>${escapeHtml(caseData.medicalRecord || '')}</p></div>
                    <h3 style="font-size:14px;margin:14px 0 4px;">正确诊疗记录</h3>`;
                entry.records.forEach(record => {
                    const label = record.kind === 'followup' ? '复诊' :
                        record.kind === 'previous' ? '上次' : '初次';
                    html += `<div class="encyclopedia-record">
                        <h4>${label}</h4>
                        <p><strong>正确诊断：</strong>${escapeHtml(record.correctDiagnosis)}</p>
                        <p><strong>正确处置：</strong>${escapeHtml(record.correctTreatment)}</p>
                    </div>`;
                });
                modalBody.innerHTML = html;
                modalBody.querySelectorAll('[data-variant-id]').forEach(button => {
                    button.addEventListener('click', () => {
                        activeVariant = button.dataset.variantId;
                        renderEntry(modalBody);
                    });
                });
                applyStaggerEntrance(modalBody, '.info-block, .encyclopedia-record, .variant-switch', 8);
            }

            showModalHTML(`
                <div class="modal-header"><h2>图鉴详情 · ${escapeHtml(getCaseForEncyclopediaEntry(baseCaseId)?.title || '病例')}</h2>
                  <button class="modal-close" id="modalClose">×</button></div>
                <div class="modal-body" id="encyclopediaDetailBody"></div>
                <div class="modal-actions"><button class="btn-secondary" id="encyclopediaClose">关闭</button></div>
            `);
            renderEntry(document.getElementById('encyclopediaDetailBody'));
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('encyclopediaClose').addEventListener('click', closeModal);
        }

        function renderEncyclopediaScreen() {
            const container = document.getElementById('screenContainer');
            if (!container) return;
            const entries = Object.entries(gameState.encyclopedia || {});
            let content = '';
            if (entries.length === 0) {
                content = '<div class="empty-state">还没有收录病例。给出诊断后才会收录。</div>';
            } else {
                content = '<div class="encyclopedia-groups">';
                DEPARTMENTS.forEach(dept => {
                    const cases = entries
                        .map(([baseId, entry]) => ({ baseId, entry, caseData: getCaseForEncyclopediaEntry(baseId) }))
                        .filter(item => item.caseData && item.caseData.department === dept.id);
                    if (!cases.length) return;
                    content += `<section class="encyclopedia-group"><h3>${dept.name}</h3>`;
                    cases.forEach(item => {
                        content += `<button class="encyclopedia-entry" data-encyclopedia-id="${escapeHtml(item.baseId)}">
                            ${escapeHtml(item.caseData.title)}
                            <span style="display:block;color:var(--muted);font-size:11px;">已见 ${item.entry.seenVariantIds.length} 个版本 · ${item.entry.records.length} 条诊疗记录</span>
                        </button>`;
                    });
                    content += '</section>';
                });
                content += '</div>';
            }
            container.innerHTML = `
                <div class="menu-screen">
                    <h2>图鉴</h2>
                    <p class="subtitle">只读资料 · 给出诊断后才会收录</p>
                    ${content}
                    <button class="btn-secondary" id="btnEncyclopediaBack">返回主菜单</button>
                </div>`;
            document.getElementById('btnEncyclopediaBack').addEventListener('click', () => {
                gameState.screen = 'menu';
                renderScreen();
            });
            container.querySelectorAll('[data-encyclopedia-id]').forEach(button => {
                button.addEventListener('click', () => openEncyclopediaEntry(button.dataset.encyclopediaId));
            });
            applyStaggerEntrance(container, '.encyclopedia-group, .empty-state', 8);
        }

        // ========== RATING ==========
        function calculateShiftRating() {
            const active = gameState.patients.filter(p => p.status === 'active' && p.slotKey && !p.slotKey.startsWith(
                'op-') || p.status === 'active');
            const activePatients = gameState.patients.filter(p => p.status === 'active');
            if (activePatients.length === 0) {
                gameState.shiftRating = Math.max(-100, Math.min(100, 100 + gameState.ratingModifier || 0));
                return gameState.shiftRating;
            }
            const avgComplexity = activePatients.reduce((sum, p) => sum + (p.complexity || 0), 0) / activePatients
                .length;
            const occupancy = Math.min(1, activePatients.length / gameState.slotCap);
            const load = avgComplexity * (0.55 + 0.45 * occupancy);
            const timePressure = -Math.floor(occupancy * 15);
            const mistakePenalty = -6 * gameState.wrongDiagnoses - 5 * gameState.wrongTreatments;
            const deathPenalty = -18 * gameState.deaths;
            const unstablePenalty = gameState.unstablePrognosisCount > 0 ? -10 : 0;
            const consultRelief = Math.min(12, 4 * gameState.successfulConsults);
            const careBonus = Math.min(15, 5 * gameState.stabilizedCriticals);
            const raw = 100 + load + timePressure + mistakePenalty + deathPenalty + unstablePenalty + consultRelief +
                careBonus;
            gameState.shiftRating = Math.max(-100, Math.min(100, Math.round(raw)));
            return gameState.shiftRating;
        }

        function updateShiftRatingDisplay() {
            const rating = gameState.shiftRating ?? 100;
            const percent = ((100 - rating) / 200) * 100;
            const pointer = document.getElementById('ratingPointer');
            if (pointer) {
                pointer.style.transform = `translateX(${percent}%)`;
            }
            const label = document.getElementById('ratingCurrent');
            if (label) {
                label.textContent = `当前 ${rating > 0 ? '+' : ''}${rating}`;
            }
        }

        // ========== TIME & PATIENT PROGRESSION ==========
        function advanceTime(deltaMinutes, actionType) {
            const diff = gameState.difficulty;
            const multi = getTimeMultiplier(diff);
            const adjustedDelta = Math.ceil((deltaMinutes * multi) / 5) * 5;
            const oldMinutes = gameState.gameMinutes;
            let newMinutes = oldMinutes + adjustedDelta;

            // check overtime
            if (gameState.overtimeActive) {
                const overtimeLimit = gameState.endMinutes + 60;
                if (newMinutes > overtimeLimit) newMinutes = overtimeLimit;
            } else {
                if (newMinutes >= gameState.endMinutes) {
                    // check if critical unstable -> overtime
                    const criticalUnstable = gameState.patients.some(p => p.status === 'active' && p.critical &&
                        !p.stabilized);
                    if (criticalUnstable && actionType !== 'standby') {
                        gameState.overtimeActive = true;
                        gameState.overtimeMinutes = Math.min(60, newMinutes - gameState.endMinutes);
                        newMinutes = gameState.endMinutes;
                    } else {
                        newMinutes = gameState.endMinutes;
                    }
                }
            }
            const actualDelta = newMinutes - oldMinutes;
            gameState.gameMinutes = newMinutes;

            processScheduledEvents();

            // tick patients
            tickPatients(actualDelta);
            calculateShiftRating();
            updateShiftRatingDisplay();
            renderHUD();
            renderNotifications();

            // check end of shift
            if (gameState.gameMinutes >= gameState.endMinutes && !gameState.overtimeActive) {
                const criticalUnstable = gameState.patients.some(p => p.status === 'active' && p.critical && !p
                    .stabilized);
                if (criticalUnstable) {
                    gameState.overtimeActive = true;
                    pushNotification('change', null, null, '已进入加班：仍有危重患者在抢救');
                } else {
                    endShift();
                }
            } else if (gameState.overtimeActive && gameState.gameMinutes >= gameState.endMinutes + 60) {
                // overtime over
                const criticalUnstable = gameState.patients.some(p => p.status === 'active' && p.critical && !p
                    .stabilized);
                if (criticalUnstable) {
                    gameState.unstablePrognosisCount++;
                }
                endShift();
            }

            // check deaths
            checkDeathsAndFailures();
            if (gameState.screen === 'game') saveGame();
        }

        function tickPatients(delta) {
            gameState.patients.forEach(p => {
                const patientDelta = Math.max(0, Math.min(delta, gameState.gameMinutes - (p.spawnMinutes ?? gameState.startMinutes)));
                if (p.status === 'waiting') {
                    p.waitTimer = (p.waitTimer || 0) + patientDelta;
                    if (p.waitTimer > 30 && !p.critical && p.severityTier < 3 && Math.random() < 0.18) {
                        p.status = 'discharged_ama';
                        p.slotKey = null;
                        gameState.leftAgainstAdvice++;
                        pushNotification('change', p.uid, null, p.name + ' 候诊超时离院');
                    }
                    return;
                }
                if (p.status !== 'active') return;

                if (!p.critical && p.caseData?.canBecomeCritical && !p.stabilized && !p.criticalPrevented) {
                    const factor = getDeteriorationMultiplier(gameState.difficulty) *
                        (p.treatOutcome === 'worsened' ? 1.6 : 1) *
                        (p.diagnosisCorrect === false ? 1.25 : 1);
                    p.criticalProgressionTimer = (p.criticalProgressionTimer ??
                        Math.max(20, (p.caseData.deteriorationInterval || 50) * 0.8)) - patientDelta * factor;
                    if (p.criticalProgressionTimer <= 0) {
                        p.critical = true;
                        p.severityTier = 5;
                        p.complexity = Math.max(-100, Math.min(-91, (p.complexity || -75) - 12));
                        p.faceId = 'F6';
                        p.deathCountdown = getDeathCountdown(gameState.difficulty);
                        p.countdownNotified = false;
                        pushNotification('change', p.uid, p.slotKey, p.label + ' 已转为危重，需立即处理');
                    }
                }

                // deterioration
                if (p.critical || p.unstable) {
                    p.deteriorationTimer = (p.deteriorationTimer || 50) - patientDelta * getDeteriorationMultiplier(gameState
                        .difficulty);
                    if (p.deteriorationTimer <= 0) {
                        p.deteriorationTimer = (p.critical ? 35 : 50) / Math.max(0.5, getDeteriorationMultiplier(
                            gameState.difficulty));
                        if (p.severityTier < 5) {
                            p.severityTier = Math.min(5, p.severityTier + 1);
                            p.complexity = Math.max(-100, (p.complexity || 0) + (p.caseData
                                ?.deteriorationStep || -12));
                            if (p.caseData?.faceProgression) {
                                const fp = p.caseData.faceProgression;
                                const cp = p.caseData.complexityProgression;
                                if (cp && p.complexity <= cp[1]) p.faceId = fp[2] || fp[1];
                                else if (cp && p.complexity <= cp[0]) p.faceId = fp[1] || fp[0];
                            }
                            pushNotification('change', p.uid, p.slotKey, p.label + '，病情加重');
                        }
                        if (p.severityTier >= 5 && p.critical && !p.stabilized) {
                            if (!p.deathCountdown || p.deathCountdown <= 0) {
                                p.deathCountdown = getDeathCountdown(gameState.difficulty);
                            }
                        }
                    }
                }
                // death countdown
                if (p.critical && !p.stabilized && p.status === 'active') {
                    if (p.deathCountdown !== undefined && p.deathCountdown !== null && p.deathCountdown > 0) {
                        // only decrease if not selected (simplified: always decrease when time passes)
                        p.deathCountdown -= patientDelta;
                        if (p.deathCountdown <= 20 && p.deathCountdown > 0 && !p.countdownNotified) {
                            p.countdownNotified = true;
                            pushNotification('change', p.uid, p.slotKey, '危重 · 剩余约 ' + Math.ceil(p
                                .deathCountdown) + ' 分钟');
                        }
                        if (p.deathCountdown <= 0) {
                            p.status = 'deceased';
                            gameState.deaths++;
                            gameState.totalDeaths++;
                            if (p.critical) {
                                gameState.criticalDeaths++;
                            }
                            pushNotification('change', p.uid, p.slotKey, p.name + ' 不幸去世');
                            renderHUD();
                            checkDeathsAndFailures();
                        }
                    }
                }
            });
            // check waiting queue
            assignWaitingPatients();
        }

        function assignWaitingPatients() {
            if (gameState.waitingQueue.length === 0) return;
            const newQueue = [];
            gameState.waitingQueue.forEach(pid => {
                const p = gameState.patients.find(pp => pp.uid === pid);
                if (!p || p.status !== 'waiting') return;
                const freeSlot = findFreeSlot(
                    p.needsAdmission || p.critical,
                    gameState.shiftType === 'night' && !p.needsAdmission && !p.critical
                );
                if (freeSlot) {
                    p.slotKey = freeSlot;
                    p.status = 'active';
                    pushNotification('admit', p.uid, p.slotKey, p.label + ' 已入格');
                } else {
                    newQueue.push(pid);
                }
            });
            gameState.waitingQueue = newQueue;
        }

        function findFreeSlot(preferWard, allowObservationFallback = false) {
            const opCount = gameState.shiftType === 'night' ? 2 : 6;
            if (!preferWard) {
                for (let i = 1; i <= opCount; i++) {
                    const key = 'op-' + String(i).padStart(2, '0');
                    if (!gameState.patients.some(p => p.slotKey === key && p.status === 'active')) return key;
                }
            }
            for (let i = 1; i <= 6; i++) {
                const key = 'wd-' + String(i).padStart(2, '0');
                if (!gameState.patients.some(p => p.slotKey === key && p.status === 'active')) return key;
            }
            if (preferWard && allowObservationFallback) {
                for (let i = 1; i <= opCount; i++) {
                    const key = 'op-' + String(i).padStart(2, '0');
                    if (!gameState.patients.some(p => p.slotKey === key && p.status === 'active')) return key;
                }
            }
            return null;
        }

        function checkDeathsAndFailures() {
            if (gameState.mode === 'endless') {
                if (gameState.criticalDeaths >= 3) {
                    gameState.screen = 'endless_fail';
                    gameState.activeRunSnapshot = null;
                    saveGame();
                    renderScreen();
                }
            } else if (gameState.mode === 'campaign') {
                const shiftDeaths = gameState.patients.filter(p => p.status === 'deceased' && p.critical).length;
                if (shiftDeaths >= 2) {
                    gameState.screen = 'campaign_fail';
                    gameState.activeRunSnapshot = null;
                    saveGame();
                    renderScreen();
                }
            }
        }

        function endShift(endedEarly = false) {
            if (gameState.screen !== 'game') return;
            gameState.endedEarly = !!endedEarly;
            gameState.screen = 'handoff';
            // calculate score
            calculateScore();
            if (!gameState.endedEarly) recordCampaignProgress();
            saveEndlessBest();
            writeHandoffTips();
            gameState.activeRunSnapshot = null;
            saveGame();
            renderScreen();
        }

        function calculateScore() {
            const raw = 1000 +
                50 * gameState.correctDiagnoses +
                40 * gameState.correctTreatments +
                30 * gameState.stabilizedCriticals +
                20 * gameState.successfulConsults -
                80 * gameState.wrongDiagnoses -
                60 * gameState.wrongTreatments -
                200 * gameState.deaths -
                30 * gameState.leftAgainstAdvice -
                30 * gameState.unstableDischarges -
                30 * gameState.harmfulExtras -
                10 * gameState.suboptimalExtras +
                Math.floor(gameState.shiftRating || 0);
            let multiplier = getDifficultyMultiplier(gameState.difficulty);
            if (gameState.usedHintsThisShift || gameState.runFlags.usedHints) {
                multiplier *= 0.55;
            }
            gameState.score = Math.floor(raw * multiplier);
            if (gameState.score < 0) gameState.score = 0;
            return gameState.score;
        }

        function getStarRating(score) {
            const diff = gameState.difficulty;
            const thresholds = diff === 'easy' ? [400, 700, 900] : [500, 700, 900];
            if (score >= thresholds[2]) return 3;
            if (score >= thresholds[1]) return 2;
            if (score >= thresholds[0]) return 1;
            return 0;
        }

        function recordCampaignProgress() {
            if (gameState.mode !== 'campaign') return;
            const criticalDeathsThisShift = gameState.patients.filter(p =>
                p.status === 'deceased' && p.critical
            ).length;
            if (criticalDeathsThisShift >= 2) return;
            const levelId = 'L' + String(gameState.shiftNumber).padStart(2, '0');
            const stars = getStarRating(gameState.score);
            const previousStars = Number(gameState.levelStars[levelId]) || 0;
            gameState.levelStars[levelId] = Math.max(previousStars, stars);
            if (gameState.shiftNumber < 8) {
                const nextLevelId = 'L' + String(gameState.shiftNumber + 1).padStart(2, '0');
                gameState.unlockedLevels = Array.from(new Set([
                    ...(gameState.unlockedLevels || []),
                    nextLevelId
                ])).sort((a, b) => a.localeCompare(b, 'zh-CN', { numeric: true }));
            }
        }

        function saveEndlessBest() {
            if (gameState.mode === 'endless') {
                gameState.endlessBestShifts = Math.max(gameState.endlessBestShifts || 0, gameState.shiftNumber);
                saveGame();
            }
        }

        function writeHandoffTips() {
            const tips = [];
            gameState.patients.forEach(p => {
                if (p.caseData?.handoffTip && !tips.includes(p.caseData.handoffTip)) {
                    tips.push(p.caseData.handoffTip);
                }
            });
            gameState.handoffTips = tips.slice(0, 3);
        }

        // ========== PATIENT OPERATIONS ==========
        function selectPatient(patientId, slotKey) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || (p.status !== 'active' && p.status !== 'waiting')) return;
            gameState.selectedPatientId = patientId;
            renderHUD();
        }

        function getSelectedPatient() {
            return gameState.patients.find(p => p.uid === gameState.selectedPatientId && p.status === 'active') ||
                null;
        }

        function getPatientBySlot(slotKey) {
            return gameState.patients.find(p => p.slotKey === slotKey && p.status === 'active') || null;
        }

        // ========== SPAWN PATIENTS ==========
        function addScheduledEvent(type, atMinutes, data = {}) {
            gameState.scheduledEvents.push({
                id: 'event_' + Date.now() + '_' + Math.random(),
                type,
                atMinutes,
                ...data
            });
            gameState.scheduledEvents.sort((a, b) => a.atMinutes - b.atMinutes);
        }

        function scheduleNextPatient(delayMin) {
            if (gameState.overtimeActive) return;
            const unused = getCasePool(gameState.department).filter(c => !gameState.usedCaseIds.has(c.baseCaseId || c.id));
            if (unused.length === 0) return;
            let atMinutes = gameState.gameMinutes + Math.round(Math.max(40, Math.min(70, delayMin)));
            if (gameState.shiftType === 'day' &&
                (gameState.difficulty === 'easy' || gameState.difficulty === 'normal') &&
                atMinutes >= 12 * 60 && atMinutes < 13 * 60 + 30) {
                atMinutes = 13 * 60 + 30;
            }
            addScheduledEvent('normal', atMinutes);
        }

        function scheduleCriticalCheckpoint() {
            if (!usesCriticalCheckpoint()) return;
            const duration = gameState.endMinutes - gameState.startMinutes;
            addScheduledEvent('criticalCheckpoint', gameState.startMinutes + Math.floor(duration * 0.4));
        }

        function usesCriticalCheckpoint() {
            return gameState.difficulty === 'hell' ||
                (gameState.mode === 'campaign' && gameState.shiftNumber === 8);
        }

        function getCurrentCriticalCount() {
            return gameState.patients.filter(p =>
                p.critical && (p.status === 'active' || p.status === 'waiting')
            ).length;
        }

        function getUnusedCriticalCases() {
            return getCasePool(gameState.department).filter(c =>
                c.critical && !gameState.usedCaseIds.has(c.baseCaseId || c.id)
            );
        }

        function getSeenCriticalCases() {
            return getCasePool(gameState.department).filter(c =>
                c.critical && gameState.usedCaseIds.has(c.baseCaseId || c.id)
            );
        }

        function spawnCriticalForPressure() {
            const unseen = getUnusedCriticalCases();
            if (unseen.length) {
                const chosen = unseen[Math.floor(Math.random() * unseen.length)];
                return spawnPatient(chosen, { allowVariant: false });
            }
            const seen = getSeenCriticalCases();
            if (seen.length) {
                const chosen = seen[Math.floor(Math.random() * seen.length)];
                return spawnPatient(chosen, { allowVariant: true });
            }
            return null;
        }

        function spawnInitialPatients() {
            const count = gameState.shiftType === 'day' ?
                (gameState.difficulty === 'hard' || gameState.difficulty === 'hell' ? 3 : 2) : 3;
            const mustHaveTwoCritical = usesCriticalCheckpoint();
            const criticalCases = getCasePool(gameState.department)
                .filter(c => c.critical)
                .sort(() => Math.random() - 0.5);
            if (mustHaveTwoCritical) {
                const uniqueCritical = [];
                const usedBases = new Set();
                for (const c of criticalCases) {
                    const baseId = c.baseCaseId || c.id;
                    if (usedBases.has(baseId)) continue;
                    usedBases.add(baseId);
                    uniqueCritical.push(c);
                    if (uniqueCritical.length === 2) break;
                }
                uniqueCritical.forEach(c => spawnPatient(c));
            }
            const available = getCasePool(gameState.department)
                .filter(c => !gameState.usedCaseIds.has(c.baseCaseId || c.id));
            while (gameState.patients.length < count && available.length) {
                const index = Math.floor(Math.random() * available.length);
                const chosen = available.splice(index, 1)[0];
                spawnPatient(chosen);
            }
            scheduleNextPatient(40 + Math.random() * 30);
            scheduleCriticalCheckpoint();
        }

        function spawnRandomPatient(options = {}) {
            const unused = getCasePool(gameState.department).filter(c =>
                !gameState.usedCaseIds.has(c.baseCaseId || c.id)
            );
            if (unused.length === 0) {
                if (!options.allowVariant) return null;
                const seen = getCasePool(gameState.department).filter(c =>
                    gameState.usedCaseIds.has(c.baseCaseId || c.id)
                );
                if (!seen.length) return null;
                return spawnPatient(seen[Math.floor(Math.random() * seen.length)], { allowVariant: true });
            }
            const caseData = unused[Math.floor(Math.random() * unused.length)];
            return spawnPatient(caseData);
        }

        function makeCaseVariant(caseData) {
            let variantNumber = 1;
            let variantId = (caseData.baseCaseId || caseData.id) + '__v' + variantNumber;
            while (getCaseById(variantId)) {
                variantNumber++;
                variantId = (caseData.baseCaseId || caseData.id) + '__v' + variantNumber;
            }
            return {
                ...caseData,
                id: variantId,
                baseCaseId: caseData.baseCaseId || caseData.id,
                title: caseData.title + '（变体）',
                ageRange: [...(caseData.ageRange || [30, 50])]
            };
        }

        function spawnPatient(caseData, options = {}) {
            const baseCaseId = caseData.baseCaseId || caseData.id;
            if (gameState.usedCaseIds.has(baseCaseId)) {
                if (!options.allowVariant) return null;
                caseData = makeCaseVariant(caseData);
            } else {
                gameState.usedCaseIds.add(baseCaseId);
            }
            const needsWard = gameState.shiftType === 'night' || caseData.critical || caseData.needsAdmission;
            const freeSlot = findFreeSlot(needsWard, gameState.shiftType === 'night');
            const patient = {
                uid: makeUid(),
                caseId: caseData.id,
                baseCaseId,
                caseData,
                name: randomName(caseData.sex),
                age: randomAge(caseData.ageRange),
                sex: caseData.sex,
                slotKey: freeSlot,
                status: freeSlot ? 'active' : 'waiting',
                visitMinutes: gameState.gameMinutes,
                spawnMinutes: gameState.gameMinutes,
                phase: 'HISTORY',
                label: caseData.initialLabel,
                complexity: caseData.initialComplexity,
                faceId: caseData.initialFace,
                severityTier: getSeverityTier(caseData.initialComplexity),
                critical: caseData.critical,
                canBecomeCritical: !!caseData.canBecomeCritical,
                criticalPrevented: false,
                criticalProgressionTimer: caseData.canBecomeCritical ?
                    Math.max(20, (caseData.deteriorationInterval || 50) * 0.8) : null,
                stabilized: false,
                examsDone: [],
                diagnosisId: null,
                diagnosisCorrect: null,
                diagnosisScored: false,
                drugsUsed: [],
                devicesUsed: [],
                drugsConfirmed: false,
                devicesConfirmed: false,
                deteriorationTimer: caseData.deteriorationInterval || 50,
                deathCountdown: caseData.critical ? getDeathCountdown(gameState.difficulty) : null,
                countdownNotified: false,
                waitTimer: 0,
                needsAdmission: caseData.needsAdmission,
                hasSeenPhysicalExam: false,
                treatOutcome: null,
                treatmentResolved: false,
                followupDone: false,
                isFollowup: false
            };
            if (caseData.critical) {
                gameState.criticalSpawned++;
            }
            gameState.patients.push(patient);
            if (freeSlot) {
                pushNotification('admit', patient.uid, patient.slotKey, caseData.title);
            } else {
                gameState.waitingQueue.push(patient.uid);
                pushNotification('admit', patient.uid, 'waiting', caseData.title + '（候诊）');
            }
            renderHUD();
            return patient;
        }

        function processScheduledEvents() {
            if (gameState.screen !== 'game') return;
            const due = gameState.scheduledEvents
                .filter(event => event.atMinutes <= gameState.gameMinutes)
                .sort((a, b) => a.atMinutes - b.atMinutes);
            if (due.length === 0) return;
            const dueIds = new Set(due.map(event => event.id));
            gameState.scheduledEvents = gameState.scheduledEvents.filter(event => !dueIds.has(event.id));
            let handledNormalEvent = false;
            const finalMinutes = gameState.gameMinutes;
            due.forEach(event => {
                gameState.gameMinutes = event.atMinutes;
                if (gameState.overtimeActive && (event.type === 'followup' || event.type === 'normal')) return;
                if (event.type === 'normal') {
                    spawnRandomPatient({ allowVariant: false });
                    handledNormalEvent = true;
                } else if (event.type === 'criticalCheckpoint') {
                    if (usesCriticalCheckpoint() && getCurrentCriticalCount() < 2) {
                        spawnCriticalForPressure();
                    }
                } else if (event.type === 'followup') {
                    spawnFollowup(event.snapshot);
                }
            });
            gameState.gameMinutes = finalMinutes;
            if (handledNormalEvent && !gameState.overtimeActive) {
                scheduleNextPatient(40 + Math.random() * 30);
            }
        }

        function spawnFollowup(snapshot) {
            if (!snapshot || gameState.overtimeActive) return;
            const baseCaseId = snapshot.baseCaseId || String(snapshot.caseId || '').split('__')[0];
            const caseData = getCaseById(baseCaseId);
            if (!caseData) return;
            const worsened = snapshot.critical || (snapshot.severityTier || 0) >= 3 ||
                ['F3', 'F4', 'F5', 'F6', 'F7'].includes(snapshot.faceId);
            const needsWard = worsened;
            const freeSlot = findFreeSlot(
                needsWard,
                gameState.shiftType === 'night' && !needsWard
            );
            const followup = {
                uid: makeUid(),
                caseId: baseCaseId,
                baseCaseId,
                caseData,
                name: snapshot.name + '（复诊）',
                age: snapshot.age,
                sex: snapshot.sex,
                slotKey: freeSlot,
                status: freeSlot ? 'active' : 'waiting',
                visitMinutes: gameState.gameMinutes,
                spawnMinutes: gameState.gameMinutes,
                phase: 'HISTORY',
                label: '复诊：' + snapshot.label,
                complexity: Math.max(-100, snapshot.complexity || -30),
                faceId: snapshot.faceId || caseData.initialFace,
                severityTier: Math.max(snapshot.severityTier || 2, 2),
                critical: !!snapshot.critical || snapshot.severityTier >= 5,
                stabilized: false,
                canBecomeCritical: !!caseData.canBecomeCritical,
                criticalPrevented: false,
                criticalProgressionTimer: null,
                examsDone: [],
                diagnosisId: null,
                diagnosisCorrect: null,
                drugsUsed: [],
                devicesUsed: [],
                drugsConfirmed: false,
                devicesConfirmed: false,
                deteriorationTimer: 50,
                deathCountdown: (!!snapshot.critical || snapshot.severityTier >= 5) ?
                    getDeathCountdown(gameState.difficulty) : null,
                countdownNotified: false,
                waitTimer: 0,
                needsAdmission: needsWard,
                hasSeenPhysicalExam: false,
                treatOutcome: null,
                followupDone: false,
                isFollowup: true
            };
            gameState.patients.push(followup);
            if (freeSlot) {
                pushNotification('followup', followup.uid, followup.slotKey, '复诊：' + snapshot.label);
            } else {
                gameState.waitingQueue.push(followup.uid);
                pushNotification('followup', followup.uid, 'waiting', '复诊候诊：' + snapshot.label);
            }
            renderHUD();
        }

        function handleDischarge(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.status !== 'active') return;
            const unstableFaceIds = ['F3', 'F4', 'F5', 'F6', 'F7'];
            const isUnstable = unstableFaceIds.includes(p.faceId) ||
                (p.faceId === 'F8' && !p.stabilized);
            const snapshot = {
                name: p.name,
                age: p.age,
                sex: p.sex,
                caseId: p.caseId,
                baseCaseId: getBaseCaseId(p),
                label: p.label,
                complexity: p.complexity,
                faceId: p.faceId,
                severityTier: p.severityTier,
                critical: p.critical
            };
            p.status = 'discharged';
            const dischargedFrom = p.slotKey;
            p.slotKey = null;
            if (isUnstable) {
                gameState.unstableDischarges++;
                gameState.score = Math.max(0, (gameState.score || 0) - 30);
            }
            pushNotification('followup', p.uid, dischargedFrom || '已出院', p.name + ' 已办理出院');
            if (!gameState.overtimeActive && (isUnstable ? Math.random() < 0.15 : Math.random() < 0.05)) {
                const midpoint = gameState.startMinutes +
                    Math.floor((gameState.endMinutes - gameState.startMinutes) / 2);
                const latest = gameState.endMinutes - 30;
                const earliest = Math.max(midpoint, gameState.gameMinutes + 5);
                if (earliest < latest) {
                    const atMinutes = Math.floor(earliest + Math.random() * (latest - earliest));
                    addScheduledEvent('followup', atMinutes, { snapshot });
                }
            }
            saveGame();
            renderHUD();
        }

        function movePatientToWard(p, wardKey) {
            p.slotKey = wardKey;
            p.status = 'active';
            p.needsAdmission = true;
            pushNotification('admit', p.uid, p.slotKey, p.name + ' 已转至' + getSlotLabel(wardKey));
            closeModal();
            advanceTime(15, 'admit');
            renderHUD();
        }

        function transferPatientOut(p) {
            p.status = 'transferred_out';
            p.slotKey = null;
            pushNotification('followup', p.uid, '已转科', p.name + ' 已申请转科');
            closeModal();
            advanceTime(15, 'transfer');
            renderHUD();
        }

        function showUrgentWardVacate(p) {
            const wardPatients = gameState.patients
                .filter(item => item.status === 'active' && item.slotKey?.startsWith('wd-'))
                .sort((a, b) => a.slotKey.localeCompare(b.slotKey));
            let html = `<div class="modal-header"><h2>加急腾床 · ${escapeHtml(p.name)}</h2>
                <button class="modal-close" id="modalClose" aria-label="关闭">×</button></div>
                <div class="modal-body"><p>请选择一名当前病房患者办理出院：</p>`;
            wardPatients.forEach(patient => {
                html += `<div class="short-list-option" data-urgent-discharge-uid="${escapeHtml(patient.uid)}" role="button" tabindex="0" style="cursor:pointer;">
                    <span>${escapeHtml(patient.name)}</span>
                    <span style="color:var(--muted);font-size:12px;">${escapeHtml(getSlotLabel(patient.slotKey))}</span>
                </div>`;
            });
            html += `</div><div class="modal-actions"><button class="btn-secondary" id="urgentVacateCancel">取消</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('urgentVacateCancel').addEventListener('click', closeModal);
            document.querySelectorAll('[data-urgent-discharge-uid]').forEach(row => {
                const choosePatient = () => {
                    const chosen = gameState.patients.find(item =>
                        item.uid === row.dataset.urgentDischargeUid
                    );
                    if (!chosen || chosen.status !== 'active' ||
                        !chosen.slotKey?.startsWith('wd-')) return;
                    const freedWard = chosen.slotKey;
                    handleDischarge(chosen.uid);
                    if (!gameState.patients.some(item => item.uid === p.uid &&
                            item.status === 'active')) return;
                    movePatientToWard(p, freedWard);
                };
                row.addEventListener('click', choosePatient);
                row.addEventListener('keydown', event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        choosePatient();
                    }
                });
            });
        }

        function handleTransfer(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.status !== 'active') return;
            const freeWard = findFreeSlot(true, false);
            const alreadyInWard = p.slotKey?.startsWith('wd-');
            if (!alreadyInWard) {
                if (freeWard) {
                    showModal('收治入院', '患者将转入当前空病房床。', [{
                        label: '收治入院',
                        action: () => movePatientToWard(p, freeWard)
                    }, {
                        label: '申请转科',
                        action: () => transferPatientOut(p),
                        cls: 'btn-secondary'
                    }, {
                        label: '取消',
                        action: () => closeModal(),
                        cls: 'btn-secondary'
                    }]);
                } else {
                    showModal('病房满员', '病房已满，可以申请转科或加急腾床。', [{
                        label: '加急腾床',
                        action: () => showUrgentWardVacate(p)
                    }, {
                        label: '申请转科',
                        action: () => transferPatientOut(p),
                        cls: 'btn-secondary'
                    }, {
                        label: '取消',
                        action: () => closeModal(),
                        cls: 'btn-secondary'
                    }]);
                }
                return;
            }
            if (!freeWard) {
                // 已在病房的患者保持原有转科流程。
                showModal('病房满员', '病房已满，可以申请转科或加急腾床。', [{
                    label: '申请转科',
                    action: () => transferPatientOut(p),
                    cls: 'btn-secondary'
                }, { label: '取消', action: () => closeModal(), cls: 'btn-secondary' }]);
                return;
            }
            movePatientToWard(p, freeWard);
        }

        function openFullChart(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p) return;
            const caseData = p.caseData;
            const chart = caseData.formalChart || {};
            const defaultType = p.slotKey?.startsWith('wd-') ? 'admission' : 'outpatient';
            const commonFields = [
                ['chiefComplaintFormal', '主诉'],
                ['presentIllness', '现病史'],
                ['pastHistory', '既往史'],
                ['allergyHistory', '过敏史']
            ];
            const admissionExtraAfterAllergy = [
                ['personalHistory', '个人史'],
                ['maritalObstetricHistory', p.sex === 'female' ? '婚育史/月经史' : '婚育史'],
                ['familyHistory', '家族史']
            ];
            const afterAllergy = [
                ['physicalExam', '体格检查']
            ];
            const admissionExam = [['specialtyExam', '专科情况']];
            const ending = [
                ['auxExamsOnArrival', '辅助检查'],
                ['preArrivalImpression', '初步诊断（接诊前印象）'],
                ['arrivalPlanNote', '处理意见'],
                ['recordSignedBy', '医师签名']
            ];

            function renderChart(type, body) {
                const fields = [];
                fields.push(['__visitTime', '就诊时间'], ['__deptLabel', '科别']);
                if (type === 'admission') fields.push(['demographics', '一般项目']);
                fields.push(...commonFields);
                if (type === 'admission') fields.push(...admissionExtraAfterAllergy);
                fields.push(...afterAllergy);
                if (type === 'admission') fields.push(...admissionExam);
                fields.push(...ending);
                let html = `<div class="chart-type-switch" role="group" aria-label="病历类型">
                    <button data-chart-type="outpatient" class="${type === 'outpatient' ? 'selected' : ''}">门急诊</button>
                    <button data-chart-type="admission" class="${type === 'admission' ? 'selected' : ''}">入院记录</button>
                </div>`;
                fields.forEach(([key, label]) => {
                    let value = key === '__visitTime' ? formatTime(p.visitMinutes ?? gameState.gameMinutes) :
                        key === '__deptLabel' ? getDeptName(caseData.department || gameState.department) :
                        chart[key];
                    if (!value && key === 'demographics') {
                        value = `${p.sex === 'female' ? '女' : '男'}，年龄 ${p.age} 岁；病史由本人或家属陈述。`;
                    }
                    if (!value) return;
                    html += `<section class="chart-section"><h3>${label}</h3><p>${escapeHtml(value)}</p></section>`;
                });
                const supplements = [];
                if (p.hasSeenPhysicalExam) supplements.push(`本次查体：${caseData.physicalExam || '已完成查体'}`);
                if (p.examsDone.length) {
                    supplements.push(`已回报检查：${p.examsDone.map(e => `${e.displayName}：${e.result}`).join('；')}`);
                }
                if (p.diagnosisId) {
                    const diagnosis = caseData.diagnosisOptions.find(d => d.id === p.diagnosisId);
                    supplements.push(`值班医师诊断：${diagnosis ? diagnosis.label : p.diagnosisId}`);
                }
                html += `<section class="chart-supplement"><h3>本次就诊补充</h3>
                    ${supplements.length ? supplements.map(text => `<p>${escapeHtml(text)}</p>`).join('') : '<p>暂无补充记录。</p>'}
                </section>
                ${chart.sourceNote ? `<p class="chart-source">资料来源：${escapeHtml(chart.sourceNote)}</p>` : ''}
                <p class="chart-disclaimer">虚构教学病例 · 非真实诊疗建议</p>`;
                body.innerHTML = html;
                body.querySelectorAll('[data-chart-type]').forEach(button => {
                    button.addEventListener('click', () => renderChart(button.dataset.chartType, body));
                });
                applyStaggerEntrance(body, '.chart-section', 8);
            }

            const title = `完整病历 · ${p.name} · ${getSlotLabel(p.slotKey)}`;
            showModalHTML(`
                <div class="modal-header"><h2>${escapeHtml(title)}</h2>
                  <button class="modal-close" id="modalClose" aria-label="关闭病历">×</button></div>
                <div class="modal-body" id="fullChartBody"></div>
                <div class="modal-actions"><button class="btn-secondary" id="fullChartClose">关闭</button></div>
            `);
            renderChart(defaultType, document.getElementById('fullChartBody'));
            document.getElementById('fullChartClose').addEventListener('click', closeModal);
            document.getElementById('modalClose').addEventListener('click', closeModal);
        }

        function showModal(title, bodyText, buttons) {
            const container = document.getElementById('modalContainer');
            if (!container) return;
            let btnsHtml = '';
            if (buttons) {
                buttons.forEach(b => {
                    btnsHtml +=
                        `<button class="${b.cls || 'btn-primary'}" data-modal-action="${b.label}">${b.label}</button>`;
                });
            }
            container.innerHTML = `<div class="modal-backdrop" id="modalBackdrop">
        <div class="modal-panel" role="dialog" aria-modal="true">
          <div class="modal-header"><h2>${title}</h2><button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body"><p>${bodyText}</p></div>
          <div class="modal-actions">${btnsHtml}</div>
        </div>
      </div>`;
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.querySelectorAll('[data-modal-action]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const label = btn.dataset.modalAction;
                    const b = buttons?.find(bb => bb.label === label);
                    if (b) b.action();
                });
            });
            document.getElementById('modalBackdrop').addEventListener('click', event => {
                if (event.target.id === 'modalBackdrop') closeModal();
            });
            applyStaggerEntrance(document.querySelector('.modal-body'), ':scope > *', 8);
            document.getElementById('modalClose')?.focus();
        }

        function showModalHTML(html) {
            const container = document.getElementById('modalContainer');
            if (!container) return;
            container.innerHTML = `<div class="modal-backdrop" id="modalBackdrop"><div class="modal-panel" role="dialog" aria-modal="true">${html}</div></div>`;
            document.getElementById('modalBackdrop').addEventListener('click', event => {
                if (event.target.id === 'modalBackdrop') closeModal();
            });
            applyStaggerEntrance(document.querySelector('.modal-body'), ':scope > *', 8);
            document.getElementById('modalClose')?.focus();
        }

        function closeModal() {
            const container = document.getElementById('modalContainer');
            if (container) container.innerHTML = '';
        }

        function closeAbbrevPopover() {
            const container = document.getElementById('abbrevPopoverContainer');
            if (container) container.innerHTML = '';
        }

        function openExamModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p) return;
            let html = `<div class="modal-header"><h2>开具检查 · ${p.name}</h2>
        <button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body">`;
            CHECKS.forEach(chk => {
                const done = p.examsDone.find(e => e.id === chk.id);
                html += `<div class="short-list-option" data-exam-id="${chk.id}" style="cursor:pointer;">
          <span>${chk.displayName}（${chk.timeCost} 分钟）</span>
          ${done?'<span style="color:var(--ok);">已做</span>':''}
        </div>`;
            });
            html += `</div><div class="modal-actions"><button class="btn-secondary" id="examClose">关闭</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('examClose').addEventListener('click', closeModal);
            document.querySelectorAll('[data-exam-id]').forEach(el => {
                el.addEventListener('click', () => {
                    const examId = el.dataset.examId;
                    if (p.examsDone.find(e => e.id === examId)) return;
                    const chk = CHECKS.find(c => c.id === examId);
                    const caseExam = p.caseData.exams?.find(ce => ce.id === examId);
                    const resultText = caseExam ? caseExam.result : '检查结果已回报（示例）';
                    p.examsDone.push({ id: examId, displayName: chk.displayName, result: resultText,
                        timeCost: chk.timeCost });
                    closeModal();
                    advanceTime(chk.timeCost, 'exam');
                    pushNotification('lab', p.uid, p.slotKey, chk.displayName + ' 结果已回');
                    if (gameState.screen === 'game') saveGame();
                    // Update label/complexity if relevant
                    if (p.caseData.faceProgression && p.examsDone.length > 2) {
                        const fp = p.caseData.faceProgression;
                        const cp = p.caseData.complexityProgression;
                        if (cp && cp[0] && p.complexity > cp[0]) {
                            p.complexity = Math.max(-100, cp[0]);
                            p.faceId = fp[1] || fp[0];
                        }
                    }
                    renderHUD();
                });
            });
        }

        function openDiagnosisModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p) return;
            const opts = getDiagnosisOptionsForDifficulty(p.caseData, gameState.difficulty);
            let html = `<div class="modal-header"><h2>诊断 · ${p.name}</h2>
        <button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body">`;
            opts.forEach(o => {
                html += `<div class="diag-option" data-diag-id="${o.id}" style="cursor:pointer;">
          <input type="radio" name="diag" value="${o.id}" ${p.diagnosisId===o.id?'checked':''}>
          <span>${o.label}</span>
          <span style="font-size:11px;color:var(--muted);">${getDeptPrimaryName(o.primaryDept)}</span>
          ${gameState.settings.hintsEnabled&&o.correct?'<span class="hint-badge">提示</span>':''}
        </div>`;
            });
            html +=
                `</div><div class="modal-actions"><button class="btn-secondary" id="diagClose">取消</button><button class="btn-primary" id="diagConfirm">确认诊断</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('diagClose').addEventListener('click', closeModal);
            document.querySelectorAll('.diag-option').forEach(el => {
                el.addEventListener('click', () => {
                    document.querySelectorAll('.diag-option').forEach(d => d.classList.remove(
                        'selected'));
                    el.classList.add('selected');
                    el.querySelector('input').checked = true;
                });
            });
            document.getElementById('diagConfirm').addEventListener('click', () => {
                const selected = document.querySelector('input[name="diag"]:checked');
                if (!selected) return;
                const diagId = selected.value;
                const diagOpt = p.caseData.diagnosisOptions.find(o => o.id === diagId);
                GameScoring.applyDiagnosisResult(
                    p,
                    gameState,
                    diagId,
                    diagOpt ? diagOpt.correct : false
                );
                recordEncyclopediaEntry(p);
                closeModal();
                advanceTime(5, 'diagnosis');
                updateConsultButtonState(p);
                renderHUD();
            });
        }

        function updateConsultButtonState(p) {
            if (!p || !p.diagnosisId) {
                document.getElementById('btnConsult').disabled = true;
                document.getElementById('btnConsult').title = '请先给出诊断';
                return;
            }
            const diag = p.caseData.diagnosisOptions.find(o => o.id === p.diagnosisId);
            if (!diag || diag.primaryDept === gameState.department) {
                document.getElementById('btnConsult').disabled = true;
                document.getElementById('btnConsult').title = '该诊断属本科诊疗范围，无需会诊';
            } else {
                document.getElementById('btnConsult').disabled = false;
                document.getElementById('btnConsult').title = '超出本科范围，可申请会诊';
            }
        }

        function openConsultModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p) return;
            if (!p.diagnosisId) return;
            const diag = p.caseData.diagnosisOptions.find(o => o.id === p.diagnosisId);
            if (!diag || diag.primaryDept === gameState.department) return;
            const targetDepts = DEPARTMENTS.filter(d => d.id !== gameState.department);
            let html = `<div class="modal-header"><h2>会诊申请 · ${p.name}</h2>
        <button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body"><p>选择会诊科室：</p>`;
            targetDepts.forEach(d => {
                html += `<div class="short-list-option" data-dept-id="${d.id}" style="cursor:pointer;">
          <span>${d.name}</span>
        </div>`;
            });
            html +=
                `</div><div class="modal-actions"><button class="btn-secondary" id="consultClose">取消</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('consultClose').addEventListener('click', closeModal);
            document.querySelectorAll('[data-dept-id]').forEach(el => {
                el.addEventListener('click', () => {
                    const deptId = el.dataset.deptId;
                    const correctDept = diag.primaryDept;
                    const timeCost = gameState.shiftType === 'night' ? 25 : 20;
                    if (deptId === correctDept) {
                        gameState.successfulConsults++;
                        p.stabilized = p.stabilized || true;
                        pushNotification('followup', p.uid, p.slotKey, '会诊成功：' + getDeptName(deptId));
                    } else {
                        gameState.wrongTreatments++;
                        pushNotification('change', p.uid, p.slotKey, '该科室无法处理此问题');
                    }
                    closeModal();
                    advanceTime(timeCost, 'consult');
                    renderHUD();
                });
            });
        }

        function openDrugModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || GameScoring.isTreatmentResolved(p)) return;
            const isEasyMode = gameState.difficulty === 'easy' || gameState.difficulty === 'normal';
            if (isEasyMode) {
                const choices = getShortDrugChoices(p.caseData);
                let html = `<div class="modal-header"><h2>用药 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body"><p style="font-size:12px;color:var(--muted);">可多选</p>`;
                choices.forEach(c => {
                    const selected = p.drugsUsed.includes(c.id);
                    html += `<div class="short-list-option ${selected?'selected':''} ${gameState.settings.hintsEnabled&&c.quality==='correct'?'hint-highlight':''}" data-drug-choice="${c.id}" style="cursor:pointer;">
            <span>${c.label}</span>
            ${gameState.settings.hintsEnabled&&c.quality==='correct'?'<span class="hint-badge">提示</span>':''}
          </div>`;
                });
                html +=
                    `</div><div class="modal-actions"><button class="btn-secondary" id="drugClose">取消</button><button class="btn-primary" id="drugConfirm">开立</button></div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('drugClose').addEventListener('click', closeModal);
                let selectedDrugs = [...p.drugsUsed];
                document.querySelectorAll('[data-drug-choice]').forEach(el => {
                    el.addEventListener('click', () => {
                        const id = el.dataset.drugChoice;
                        if (selectedDrugs.includes(id)) {
                            selectedDrugs = selectedDrugs.filter(d => d !== id);
                            el.classList.remove('selected');
                        } else {
                            selectedDrugs.push(id);
                            el.classList.add('selected');
                        }
                    });
                });
                document.getElementById('drugConfirm').addEventListener('click', () => {
                    p.drugsUsed = selectedDrugs;
                    p.drugsConfirmed = true;
                    closeModal();
                    tryEvaluateTreatment(p);
                    advanceTime(5, 'treatment');
                    renderHUD();
                });
            } else {
                // pharmacy search
                let searchQuery = '';
                let activeCategory = '';
                let selectedDrugs = [...p.drugsUsed];
                const categories = [...new Set(DRUGS.map(d => d.category))];
                let html = `<div class="modal-header"><h2>药房 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body">
            <input type="text" class="pharmacy-search" id="pharmSearch" placeholder="药名 / 拼音首字母 / 类别">
            <div class="category-chips" id="catChips">
              <button class="category-chip active" data-cat="">全部</button>`;
                categories.forEach(c => {
                    html += `<button class="category-chip" data-cat="${c}">${c}</button>`;
                });
                html += `</div><div class="pharmacy-list" id="pharmList"></div>
          </div><div class="modal-actions">
            ${isDeferredCareCase(p.caseData)?'<button class="btn-secondary" id="drugNoTreatment">暂不开药，完善检查并请专科评估</button>':''}
            <button class="btn-secondary" id="drugClose">取消</button><button class="btn-primary" id="drugConfirm">开立</button>
          </div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('drugClose').addEventListener('click', closeModal);
                const pharmList = document.getElementById('pharmList');

                function renderPharmList() {
                    let drugs = DRUGS.filter(d => {
                        const q = searchQuery.toLowerCase();
                        const matchQ = !q || d.displayName.toLowerCase().includes(q) || (d
                            .pinyinInitials || '').toLowerCase().includes(q) || (d.category || '')
                            .toLowerCase().includes(q) || (d.tags || []).some(t => t.toLowerCase()
                            .includes(q));
                        const matchC = !activeCategory || d.category === activeCategory;
                        return matchQ && matchC;
                    });
                    let listHtml = '';
                    if (drugs.length === 0) {
                        listHtml = '<div class="empty-state">无匹配，试试拼音首字母或切换类别</div>';
                    } else {
                        drugs.forEach(d => {
                            const sel = selectedDrugs.includes(d.id);
                            const isCorrect = (p.caseData.correctDrugIds || []).includes(d.id);
                            listHtml += `<div class="pharmacy-row ${sel?'selected':''} ${gameState.settings.hintsEnabled&&isCorrect?'hint-highlight':''}" data-drug-id="${d.id}" style="cursor:pointer;">
                <span class="check-indicator">${sel?'✓':''}</span>
                <span class="drug-name">${d.displayName}</span>
                <span class="drug-indication">${d.indication}</span>
                <span class="drug-cat">${d.category}</span>
                ${gameState.settings.hintsEnabled&&isCorrect?'<span class="hint-badge">提示</span>':''}
              </div>`;
                        });
                    }
                    pharmList.innerHTML = listHtml;
                    pharmList.querySelectorAll('[data-drug-id]').forEach(el => {
                        el.addEventListener('click', () => {
                            const id = el.dataset.drugId;
                            if (selectedDrugs.includes(id)) {
                                selectedDrugs = selectedDrugs.filter(d => d !== id);
                            } else {
                                selectedDrugs.push(id);
                            }
                            renderPharmList();
                        });
                    });
                    applyStaggerEntrance(pharmList, '.pharmacy-row', 8);
                }
                document.getElementById('pharmSearch').addEventListener('input', (e) => {
                    searchQuery = e.target.value.trim();
                    renderPharmList();
                });
                document.querySelectorAll('#catChips .category-chip').forEach(chip => {
                    chip.addEventListener('click', () => {
                        document.querySelectorAll('#catChips .category-chip').forEach(c => c
                            .classList.remove('active'));
                        chip.classList.add('active');
                        activeCategory = chip.dataset.cat;
                        renderPharmList();
                    });
                });
                document.getElementById('drugConfirm').addEventListener('click', () => {
                    p.drugsUsed = selectedDrugs;
                    p.drugsConfirmed = true;
                    closeModal();
                    tryEvaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
                document.getElementById('drugNoTreatment')?.addEventListener('click', () => {
                    p.drugsUsed = ['no_drug'];
                    p.drugsConfirmed = true;
                    p.devicesUsed = [];
                    p.devicesConfirmed = true;
                    closeModal();
                    evaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
                renderPharmList();
            }
        }

        function openDeviceModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || GameScoring.isTreatmentResolved(p)) return;
            const isEasyMode = gameState.difficulty === 'easy' || gameState.difficulty === 'normal';
            if (isEasyMode) {
                const choices = getShortDeviceChoices(p.caseData);
                let html = `<div class="modal-header"><h2>仪器 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body"><p style="font-size:12px;color:var(--muted);">可多选</p>`;
                choices.forEach(c => {
                    const selected = p.devicesUsed.includes(c.id);
                    html += `<div class="short-list-option ${selected?'selected':''} ${gameState.settings.hintsEnabled&&c.quality==='correct'?'hint-highlight':''}" data-device-choice="${c.id}" style="cursor:pointer;">
            <span>${c.label}</span>
            ${gameState.settings.hintsEnabled&&c.quality==='correct'?'<span class="hint-badge">提示</span>':''}
          </div>`;
                });
                html +=
                    `</div><div class="modal-actions"><button class="btn-secondary" id="devClose">取消</button><button class="btn-primary" id="devConfirm">使用</button></div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('devClose').addEventListener('click', closeModal);
                let selectedDevs = [...p.devicesUsed];
                document.querySelectorAll('[data-device-choice]').forEach(el => {
                    el.addEventListener('click', () => {
                        const id = el.dataset.deviceChoice;
                        if (selectedDevs.includes(id)) {
                            selectedDevs = selectedDevs.filter(d => d !== id);
                            el.classList.remove('selected');
                        } else {
                            selectedDevs.push(id);
                            el.classList.add('selected');
                        }
                    });
                });
                document.getElementById('devConfirm').addEventListener('click', () => {
                    p.devicesUsed = selectedDevs;
                    p.devicesConfirmed = true;
                    closeModal();
                    tryEvaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
            } else {
                let searchQuery = '';
                let activeCategory = '';
                let selectedDevs = [...p.devicesUsed];
                const categories = [...new Set(DEVICES.map(d => d.category))];
                let html = `<div class="modal-header"><h2>设备科 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body">
            <input type="text" class="pharmacy-search" id="devSearch" placeholder="仪器名 / 拼音首字母 / 类别">
            <div class="category-chips" id="devChips">
              <button class="category-chip active" data-cat="">全部</button>`;
                categories.forEach(c => {
                    html += `<button class="category-chip" data-cat="${c}">${c}</button>`;
                });
                html += `</div><div class="pharmacy-list" id="devList"></div>
          </div><div class="modal-actions">
            ${isDeferredCareCase(p.caseData)?'<button class="btn-secondary" id="devNoTreatment">暂不开药，完善检查并请专科评估</button>':''}
            <button class="btn-secondary" id="devClose">取消</button><button class="btn-primary" id="devConfirm">使用</button>
          </div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('devClose').addEventListener('click', closeModal);
                const devList = document.getElementById('devList');

                function renderDevList() {
                    let devs = DEVICES.filter(d => {
                        const q = searchQuery.toLowerCase();
                        const matchQ = !q || d.displayName.toLowerCase().includes(q) || (d
                            .pinyinInitials || '').toLowerCase().includes(q) || (d.category || '')
                            .toLowerCase().includes(q);
                        const matchC = !activeCategory || d.category === activeCategory;
                        return matchQ && matchC;
                    });
                    let listHtml = '';
                    if (devs.length === 0) {
                        listHtml = '<div class="empty-state">无匹配</div>';
                    } else {
                        devs.forEach(d => {
                            const sel = selectedDevs.includes(d.id);
                            const isCorrect = (p.caseData.correctDeviceIds || []).includes(d.id);
                            listHtml += `<div class="pharmacy-row ${sel?'selected':''}" data-dev-id="${d.id}" style="cursor:pointer;">
                <span class="check-indicator">${sel?'✓':''}</span>
                <span class="drug-name">${d.displayName}</span>
                <span class="drug-indication">${d.purpose}</span>
                <span class="drug-cat">${d.timeCost} 分钟</span>
                ${gameState.settings.hintsEnabled&&isCorrect?'<span class="hint-badge">提示</span>':''}
              </div>`;
                        });
                    }
                    devList.innerHTML = listHtml;
                    devList.querySelectorAll('[data-dev-id]').forEach(el => {
                        el.addEventListener('click', () => {
                            const id = el.dataset.devId;
                            if (selectedDevs.includes(id)) {
                                selectedDevs = selectedDevs.filter(d => d !== id);
                            } else {
                                selectedDevs.push(id);
                            }
                            renderDevList();
                        });
                    });
                    applyStaggerEntrance(devList, '.pharmacy-row', 8);
                }
                document.getElementById('devSearch').addEventListener('input', (e) => {
                    searchQuery = e.target.value.trim();
                    renderDevList();
                });
                document.querySelectorAll('#devChips .category-chip').forEach(chip => {
                    chip.addEventListener('click', () => {
                        document.querySelectorAll('#devChips .category-chip').forEach(c => c
                            .classList.remove('active'));
                        chip.classList.add('active');
                        activeCategory = chip.dataset.cat;
                        renderDevList();
                    });
                });
                document.getElementById('devConfirm').addEventListener('click', () => {
                    p.devicesUsed = selectedDevs;
                    p.devicesConfirmed = true;
                    closeModal();
                    tryEvaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
                document.getElementById('devNoTreatment')?.addEventListener('click', () => {
                    p.drugsUsed = ['no_drug'];
                    p.drugsConfirmed = true;
                    p.devicesUsed = [];
                    p.devicesConfirmed = true;
                    closeModal();
                    evaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
                renderDevList();
            }
        }

        function shouldEvaluateTreatment(p) {
            const hasCorrectDrugs = (p.caseData.correctDrugIds || []).length > 0;
            const hasCorrectDevices = (p.caseData.correctDeviceIds || []).length > 0;
            if (hasCorrectDrugs && hasCorrectDevices) {
                return !!(p.drugsConfirmed && p.devicesConfirmed);
            }
            if (hasCorrectDrugs) return !!p.drugsConfirmed;
            if (hasCorrectDevices) return !!p.devicesConfirmed;
            return p.drugsUsed.includes('no_drug');
        }

        function tryEvaluateTreatment(p) {
            if (!shouldEvaluateTreatment(p)) return null;
            return evaluateTreatment(p);
        }

        function evaluateTreatment(p) {
            if (GameScoring.isTreatmentResolved(p)) return p.treatOutcome;
            const correctDrugIds = p.caseData.correctDrugIds || [];
            const correctDeviceIds = p.caseData.correctDeviceIds || [];
            const decoyDrugIds = p.caseData.decoyDrugIds || [];
            const allDrugsCorrect = correctDrugIds.every(id => p.drugsUsed.includes(id)) ||
                (correctDrugIds.length === 0 &&
                    (!isDeferredCareCase(p.caseData) || p.drugsUsed.includes('no_drug')));
            const allDevicesCorrect = correctDeviceIds.every(id => p.devicesUsed.includes(id)) ||
                correctDeviceIds.length === 0;
            const hasHarmful = p.drugsUsed.some(id => decoyDrugIds.includes(id) || id === 'no_drug' && correctDrugIds
                .length > 0);
            const correctBase = allDrugsCorrect && allDevicesCorrect;
            if (correctBase) {
                GameScoring.recordTreatmentSuccess(p, gameState);
                if (p.critical) {
                    if (!p.stabilized) gameState.stabilizedCriticals++;
                    p.stabilized = true;
                    p.deathCountdown = null;
                } else if (p.canBecomeCritical) {
                    p.criticalPrevented = true;
                    p.stabilized = true;
                }
                p.treatOutcome = 'improved';
                // count harmful extras
                p.drugsUsed.forEach(did => {
                    if (decoyDrugIds.includes(did)) {
                        gameState.harmfulExtras++;
                    }
                });
                p.devicesUsed.forEach(did => {
                    if ((p.caseData.decoyDeviceIds || []).includes(did)) {
                        gameState.harmfulExtras++;
                    }
                });
                // suboptimal extras
                const suboptimalDrugs = p.drugsUsed.filter(did => !correctDrugIds.includes(did) && !decoyDrugIds
                    .includes(did) && did !== 'no_drug');
                gameState.suboptimalExtras += suboptimalDrugs.length;
                // reduce complexity
                p.complexity = Math.min(p.complexity || 0, p.complexity + 20);
                p.severityTier = Math.max(0, p.severityTier - 1);
            } else {
                // check if all correct selected but extra harmful
                const allCorrectSelected = correctDrugIds.every(id => p.drugsUsed.includes(id)) && correctDeviceIds
                    .every(id => p.devicesUsed.includes(id));
                if (allCorrectSelected) {
                    GameScoring.recordTreatmentSuccess(p, gameState);
                    p.treatOutcome = 'stable';
                    p.drugsUsed.forEach(did => {
                        if (decoyDrugIds.includes(did)) gameState.harmfulExtras++;
                    });
                    p.complexity = Math.max(-100, p.complexity + 5);
                } else {
                    gameState.wrongTreatments++;
                    p.treatOutcome = 'worsened';
                    p.severityTier = Math.min(5, p.severityTier + 1);
                    p.complexity = Math.max(-100, p.complexity - 12);
                    if (p.critical) {
                        p.deathCountdown = Math.min(p.deathCountdown || getDeathCountdown(gameState.difficulty),
                            Math.max(5, (p.deathCountdown || getDeathCountdown(gameState.difficulty)) - 20));
                    }
                }
            }
            p.drugsUsed = [];
            p.devicesUsed = [];
            p.drugsConfirmed = false;
            p.devicesConfirmed = false;
            return p.treatOutcome;
        }

        function performPhysicalExam(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p) return;
            p.hasSeenPhysicalExam = true;
            advanceTime(10, 'exam');
            pushNotification('lab', p.uid, p.slotKey, '查体完成');
            if (gameState.screen === 'game') saveGame();
            renderHUD();
        }

        function standbyTime(minutes) {
            if (gameState.overtimeActive) return;
            const adjusted = Math.ceil((minutes * getTimeMultiplier(gameState.difficulty)) / 5) * 5;
            const actualDelta = Math.min(adjusted, gameState.endMinutes - gameState.gameMinutes);
            if (actualDelta <= 0) {
                endShift();
                return;
            }
            // hard/hell: random emergency
            if ((gameState.difficulty === 'hard' || gameState.difficulty === 'hell') && actualDelta > 0) {
                const chance = actualDelta / 15 * 0.25;
                if (Math.random() < chance) {
                    spawnRandomPatient({ allowVariant: true });
                }
            }
            advanceTime(minutes, 'standby');
        }

        function buildActiveRunSnapshot() {
            return {
                mode: gameState.mode,
                difficulty: gameState.difficulty,
                department: gameState.department,
                shiftNumber: gameState.shiftNumber,
                shiftType: gameState.shiftType,
                gameMinutes: gameState.gameMinutes,
                startMinutes: gameState.startMinutes,
                endMinutes: gameState.endMinutes,
                slotCap: gameState.slotCap,
                patients: gameState.patients,
                selectedPatientId: gameState.selectedPatientId,
                notifications: gameState.notifications,
                extractedNotifId: gameState.extractedNotifId,
                shiftRating: gameState.shiftRating,
                score: gameState.score,
                criticalDeaths: gameState.criticalDeaths,
                wrongDiagnoses: gameState.wrongDiagnoses,
                wrongTreatments: gameState.wrongTreatments,
                deaths: gameState.deaths,
                leftAgainstAdvice: gameState.leftAgainstAdvice,
                unstableDischarges: gameState.unstableDischarges,
                harmfulExtras: gameState.harmfulExtras,
                suboptimalExtras: gameState.suboptimalExtras,
                correctDiagnoses: gameState.correctDiagnoses,
                correctTreatments: gameState.correctTreatments,
                stabilizedCriticals: gameState.stabilizedCriticals,
                successfulConsults: gameState.successfulConsults,
                unstablePrognosisCount: gameState.unstablePrognosisCount,
                handoffTips: gameState.handoffTips,
                totalDeaths: gameState.totalDeaths,
                overtimeActive: gameState.overtimeActive,
                overtimeMinutes: gameState.overtimeMinutes,
                criticalSpawned: gameState.criticalSpawned,
                usedCaseIds: Array.from(gameState.usedCaseIds),
                scheduledEvents: gameState.scheduledEvents,
                waitingQueue: gameState.waitingQueue,
                runFlags: gameState.runFlags,
                usedHintsThisShift: gameState.usedHintsThisShift
            };
        }

        function resumeActiveRun() {
            const run = gameState.activeRunSnapshot;
            if (!run || !gameState.caseDataLoaded) return;
            [
                'mode', 'difficulty', 'department', 'shiftNumber', 'shiftType',
                'gameMinutes', 'startMinutes', 'endMinutes', 'slotCap',
                'selectedPatientId', 'notifications', 'extractedNotifId',
                'shiftRating', 'score', 'criticalDeaths', 'wrongDiagnoses',
                'wrongTreatments', 'deaths', 'leftAgainstAdvice', 'unstableDischarges',
                'harmfulExtras', 'suboptimalExtras', 'correctDiagnoses',
                'correctTreatments', 'stabilizedCriticals', 'successfulConsults',
                'unstablePrognosisCount', 'handoffTips', 'totalDeaths',
                'overtimeActive', 'overtimeMinutes', 'criticalSpawned',
                'waitingQueue'
            ].forEach(key => {
                if (run[key] !== undefined) gameState[key] = run[key];
            });
            gameState.patients = (run.patients || []).map(patient => {
                const baseCaseId = getBaseCaseId(patient);
                const savedCaseId = patient.caseId || patient.caseData?.id || baseCaseId;
                let caseData = getCaseById(baseCaseId) || patient.caseData;
                if (String(savedCaseId).includes('__v')) {
                    const originalCase = getCaseById(baseCaseId);
                    if (originalCase) {
                        caseData = makeCaseVariant(originalCase);
                        caseData.id = savedCaseId;
                        caseData.baseCaseId = baseCaseId;
                    }
                }
                return {
                    ...patient,
                    caseId: savedCaseId,
                    baseCaseId,
                    caseData,
                    drugsUsed: patient.drugsUsed || [],
                    devicesUsed: patient.devicesUsed || [],
                    drugsConfirmed: patient.drugsConfirmed === true,
                    devicesConfirmed: patient.devicesConfirmed === true
                };
            });
            gameState.usedCaseIds = new Set(run.usedCaseIds || []);
            gameState.scheduledEvents = run.scheduledEvents || [];
            gameState.runFlags = run.runFlags || { usedHints: false };
            gameState.usedHintsThisShift = !!run.usedHintsThisShift;
            gameState.screen = 'game';
            applyMotionPreference();
            renderScreen();
            gameState.notifications.forEach(notification => scheduleNotifDismiss(notification.id));
        }

        // ========== RENDER ==========
        function renderScreen() {
            const container = document.getElementById('screenContainer');
            if (!container) return;
            const s = gameState.screen;
            if (s === 'menu') {
                const hasActiveRun = !!gameState.activeRunSnapshot;
                const canContinue = hasActiveRun && gameState.caseDataLoaded;
                const dataError = !gameState.caseDataLoaded;
                container.innerHTML = `
          <div class="menu-screen">
            <h1>值班医生模拟器</h1>
            <div class="subtitle">虚构教学病例 · 非真实诊疗建议</div>
            ${dataError ? '<div class="menu-error" role="alert">病例数据加载失败，请确认 data/cases.js 与 index.html 在同一目录。</div>' : ''}
            <div class="menu-buttons">
              <div class="menu-entry"><button class="btn-primary" id="btnCampaign" ${dataError ? 'disabled' : ''}>闯关模式</button></div>
              <div class="menu-entry"><button class="btn-primary" id="btnEndless" ${dataError ? 'disabled' : ''}>无尽模式</button></div>
              <div class="menu-entry">
                <button class="btn-secondary" id="btnContinue" ${canContinue ? '' : 'disabled'}>继续游戏</button>
                <div class="menu-entry-note">${dataError ? '病例数据不可用' : hasActiveRun ? '恢复上次未完成的班次' : '没有进行中的班次'}</div>
              </div>
              <div class="menu-entry"><button class="btn-secondary" id="btnEncyclopedia">图鉴</button></div>
              <div class="menu-entry"><button class="btn-secondary" id="btnSettings">设置</button></div>
            </div>
          </div>`;
                if (!dataError) {
                    document.getElementById('btnCampaign').addEventListener('click', () => {
                        gameState.mode = 'campaign';
                        gameState.shiftNumber = 1;
                        gameState.screen = 'select_difficulty';
                        renderScreen();
                    });
                    document.getElementById('btnEndless').addEventListener('click', () => {
                        gameState.mode = 'endless';
                        gameState.shiftNumber = 1;
                        gameState.screen = 'select_difficulty';
                        renderScreen();
                    });
                }
                document.getElementById('btnContinue').addEventListener('click', () => {
                    if (canContinue) resumeActiveRun();
                });
                document.getElementById('btnEncyclopedia').addEventListener('click', () => {
                    gameState.screen = 'encyclopedia';
                    renderScreen();
                });
                document.getElementById('btnSettings').addEventListener('click', () => openSettingsModal());
            } else if (s === 'select_difficulty') {
                container.innerHTML = `
          <div class="menu-screen">
            <h2>选择难度</h2>
            <div class="difficulty-grid">
              <button class="difficulty-btn ${gameState.difficulty==='easy'?'selected':''}" data-diff="easy">简单<span class="diff-desc">教程友好 · 时间×0.8</span></button>
              <button class="difficulty-btn ${gameState.difficulty==='normal'?'selected':''}" data-diff="normal">普通<span class="diff-desc">标准体验 · 时间×1.0</span></button>
              <button class="difficulty-btn ${gameState.difficulty==='hard'?'selected':''}" data-diff="hard">困难<span class="diff-desc">检索压力 · 时间×1.1</span></button>
              <button class="difficulty-btn ${gameState.difficulty==='hell'?'selected':''}" data-diff="hell">地狱<span class="diff-desc">双危重 · 时间×1.25</span></button>
            </div>
            <button class="btn-primary" id="btnDiffNext">下一步</button>
            <button class="btn-secondary" id="btnDiffBack">返回</button>
          </div>`;
                document.querySelectorAll('[data-diff]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        gameState.difficulty = btn.dataset.diff;
                        document.querySelectorAll('[data-diff]').forEach(b => b.classList.remove(
                            'selected'));
                        btn.classList.add('selected');
                    });
                });
                document.getElementById('btnDiffNext').addEventListener('click', () => {
                    gameState.screen = 'select_dept';
                    renderScreen();
                });
                document.getElementById('btnDiffBack').addEventListener('click', () => {
                    gameState.screen = 'menu';
                    renderScreen();
                });
            } else if (s === 'select_dept') {
                let deptHtml = '';
                DEPARTMENTS.forEach(d => {
                    deptHtml += `<button class="dept-cell ${gameState.department===d.id?'selected':''}" data-dept="${d.id}">${d.name}</button>`;
                });
                container.innerHTML = `
          <div class="menu-screen">
            <h2>选择科室</h2>
            <div class="dept-grid">${deptHtml}</div>
            <button class="btn-primary" id="btnDeptNext">下一步</button>
            <button class="btn-secondary" id="btnDeptBack">返回</button>
          </div>`;
                document.querySelectorAll('[data-dept]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        gameState.department = btn.dataset.dept;
                        document.querySelectorAll('[data-dept]').forEach(b => b.classList.remove(
                            'selected'));
                        btn.classList.add('selected');
                    });
                });
                document.getElementById('btnDeptNext').addEventListener('click', () => {
                    gameState.screen = 'briefing';
                    renderScreen();
                });
                document.getElementById('btnDeptBack').addEventListener('click', () => {
                    gameState.screen = 'select_difficulty';
                    renderScreen();
                });
            } else if (s === 'briefing') {
                const shift = gameState.shiftNumber % 2 === 1 ? 'day' : 'night';
                gameState.shiftType = shift;
                const range = getShiftRange(shift);
                const shiftLabel = shift === 'day' ? '白班 08:00–17:00' : '夜班 17:00–次日 08:00';
                container.innerHTML = `
          <div class="menu-screen">
            <h2>班次确认</h2>
            <p>科室：${getDeptName(gameState.department)}</p>
            <p>难度：${getDifficultyName(gameState.difficulty)}</p>
            <p>班种：${shiftLabel}</p>
            <p>模式：${gameState.mode === 'campaign' ? '闯关' : '无尽'} · 第${gameState.shiftNumber}班</p>
            <button class="btn-primary" id="btnStartShift">开始值班</button>
            <button class="btn-secondary" id="btnBriefBack">返回</button>
          </div>`;
                document.getElementById('btnStartShift').addEventListener('click', () => startShift());
                document.getElementById('btnBriefBack').addEventListener('click', () => {
                    gameState.screen = 'select_dept';
                    renderScreen();
                });
            } else if (s === 'encyclopedia') {
                renderEncyclopediaScreen();
            } else if (s === 'game') {
                renderGameHUD();
            } else if (s === 'handoff' || s === 'settle') {
                const score = gameState.score;
                const stars = getStarRating(score);
                const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
                const endedEarly = !!gameState.endedEarly;
                const earlyCampaignSettlement = endedEarly && gameState.mode === 'campaign';
                const newAdmits = gameState.patients.length;
                const criticalCount = gameState.patients.filter(p => p.critical && p.status === 'active').length;
                const severeCount = gameState.patients.filter(p => p.severityTier >= 4 && !p.critical && p.status ===
                    'active').length;
                const deathCount = gameState.deaths;
                const tipsHtml = gameState.handoffTips.map(t => `<li>${t}</li>`).join('');
                let unlockText = '';
                if (gameState.mode === 'campaign' && !endedEarly) {
                    const nextLevel = 'L' + String(gameState.shiftNumber + 1).padStart(2, '0');
                    if (gameState.shiftNumber < 8) {
                        unlockText = `通关可解锁下一关 ${nextLevel}`;
                    } else {
                        unlockText = '已完成全部关卡！';
                    }
                }
                const unlockHtml = unlockText ? `<p>${unlockText}</p>` : '';
                const handoffTitle = earlyCampaignSettlement ? '提前离岗结算' : '交班统计';
                const earlyLeaveHtml = earlyCampaignSettlement ?
                    '<p>未到达交班时刻，本班不计入通关。</p>' : '';
                const nextAction = earlyCampaignSettlement ? '重试本关' : gameState.mode === 'campaign' ?
                    (gameState.shiftNumber < 8 ? '进入下一关' : '返回主菜单') :
                    (gameState.criticalDeaths < 3 ? '继续下一班' : '结束');
                container.innerHTML = `
          <div class="menu-screen">
            <h2>${handoffTitle}</h2>
            ${earlyLeaveHtml}
            <div class="handoff-cards">
              <div class="handoff-card"><div class="num" style="color:var(--active-text);">${newAdmits}</div><div class="label">新入院</div></div>
              <div class="handoff-card"><div class="num" style="color:var(--danger);">${criticalCount}</div><div class="label">病危</div></div>
              <div class="handoff-card"><div class="num" style="color:var(--warn);">${severeCount}</div><div class="label">病重</div></div>
              <div class="handoff-card"><div class="num" style="color:var(--ink);">${deathCount}</div><div class="label">死亡</div></div>
            </div>
            <div style="margin:12px 0;">
              <h3>班次结算</h3>
              <p>总分：<strong>${score}</strong>（${getDifficultyName(gameState.difficulty)} × ${getDifficultyMultiplier(gameState.difficulty)}${gameState.usedHintsThisShift?' × 0.55 提示局':''}）</p>
              <div class="settle-stars">${starStr}</div>
              <p>班次难度评级：${gameState.shiftRating > 0 ? '+' : ''}${gameState.shiftRating}</p>
              ${unlockHtml}
            </div>
            ${tipsHtml?'<div style="text-align:left;margin:8px 0;"><h4 style="font-weight:700;font-size:13px;">最容易被忽略</h4><ul style="padding-left:20px;font-size:12px;">'+tipsHtml+'</ul></div>':''}
            <div class="menu-buttons">
              <button class="btn-primary" id="btnNextAction">${nextAction}</button>
              <button class="btn-secondary" id="btnSettleMenu">主菜单</button>
            </div>
          </div>`;
                document.getElementById('btnNextAction').addEventListener('click', () => {
                    if (gameState.endedEarly && gameState.mode === 'campaign') {
                        resetShift();
                        gameState.screen = 'briefing';
                        renderScreen();
                        return;
                    }
                    if (gameState.mode === 'campaign') {
                        if (gameState.shiftNumber < 8) {
                            gameState.shiftNumber++;
                            gameState.screen = 'briefing';
                            renderScreen();
                        } else {
                            gameState.screen = 'menu';
                            gameState.shiftNumber = 1;
                            renderScreen();
                        }
                    } else {
                        // endless: select next dept
                        if (gameState.criticalDeaths >= 3) {
                            gameState.screen = 'endless_fail';
                            renderScreen();
                        } else {
                            gameState.screen = 'select_dept';
                            gameState.shiftNumber++;
                            renderScreen();
                        }
                    }
                });
                document.getElementById('btnSettleMenu').addEventListener('click', () => {
                    gameState.screen = 'menu';
                    renderScreen();
                });
            } else if (s === 'endless_fail') {
                container.innerHTML = `
          <div class="menu-screen">
            <h2>无尽模式结束</h2>
            <div class="game-over-panel">
              <h2 style="color:var(--danger);">三名危重患者不幸去世</h2>
              <p>最长存活班次数：${gameState.endlessBestShifts}</p>
              <p>本班评分：${gameState.score}</p>
            </div>
            <button class="btn-primary" id="btnFailMenu">返回主菜单</button>
          </div>`;
                document.getElementById('btnFailMenu').addEventListener('click', () => {
                    gameState.screen = 'menu';
                    gameState.patients = [];
                    gameState.criticalDeaths = 0;
                    renderScreen();
                });
            } else if (s === 'campaign_fail') {
                container.innerHTML = `
          <div class="menu-screen">
            <h2>闯关失败</h2>
            <div class="game-over-panel">
              <h2 style="color:var(--danger);">本班危重死亡 ≥ 2</h2>
              <p>本班评分：${gameState.score}</p>
              <p>可重新尝试本关</p>
            </div>
            <button class="btn-primary" id="btnRetry">重试本关</button>
            <button class="btn-secondary" id="btnFailMenu">返回主菜单</button>
          </div>`;
                document.getElementById('btnRetry').addEventListener('click', () => {
                    resetShift();
                    gameState.screen = 'briefing';
                    renderScreen();
                });
                document.getElementById('btnFailMenu').addEventListener('click', () => {
                    gameState.screen = 'menu';
                    gameState.patients = [];
                    gameState.deaths = 0;
                    gameState.shiftNumber = 1;
                    renderScreen();
                });
            }
            const handoffCards = container.querySelector('.handoff-cards');
            if (handoffCards) {
                applyStaggerEntrance(handoffCards, '.handoff-card', 4);
            }
            window.scrollTo(0, 0);
        }

        function renderGameHUD() {
            const container = document.getElementById('screenContainer');
            if (!container) return;
            const shiftLabel = gameState.shiftType === 'day' ? '白班' : '夜班';
            const deptName = getDeptName(gameState.department);
            const p = getSelectedPatient();
            let narrativeHtml = '';
            if (p) {
                narrativeHtml = `
          <div class="narrative-meta">
            ${p.critical?'<span class="narrative-pill pill-critical">危重</span>':''}
            ${p.severityTier>=4&&!p.critical?'<span class="narrative-pill pill-severe">病重</span>':''}
            <span class="narrative-pill pill-info">${p.label}</span>
          </div>
          <div class="narrative-title">${p.name} · ${p.age}岁${p.sex==='male'?'男':'女'}</div>
          <div class="narrative-quote">${p.caseData.patientStatement || p.caseData.chiefComplaint}</div>
          <div class="info-block"><h4>病历</h4><p>${p.caseData.medicalRecord}</p></div>
          <div class="info-block"><h4>患者自述</h4><p>${p.caseData.patientStatement}</p></div>
          ${p.hasSeenPhysicalExam?'<div class="info-block"><h4>查体</h4><p>'+p.caseData.physicalExam+'</p></div>':'<button class="btn-ghost" id="btnPhysicalExam" style="font-size:12px;">查体（10分钟）</button>'}
          ${p.examsDone.length>0?'<div class="info-block"><h4>检查结果</h4>' + p.examsDone.map(e=>'<p>· '+e.displayName+'：'+e.result+'</p>').join('') + '</div>':''}
          ${p.diagnosisId?'<div class="info-block"><h4>诊断</h4><p>' + (p.caseData.diagnosisOptions.find(d=>d.id===p.diagnosisId)?.label||p.diagnosisId) + (p.diagnosisCorrect===true?'（已确认）':'（有误）') + '</p></div>':''}
          <div class="complexity-display">复杂度 ${p.complexity}</div>
          ${p.critical&&!p.stabilized?'<div style="font-size:12px;color:var(--danger);font-weight:700;">危重 · 剩余约 ' + Math.max(0,Math.ceil(p.deathCountdown||0)) + ' 分钟</div>':''}
          <div class="action-buttons">
            <button class="btn-secondary" id="btnExam">开具检查</button>
            <button class="btn-secondary" id="btnDiag">开具诊断</button>
            <button class="btn-secondary" id="btnDrug">用药</button>
            <button class="btn-secondary" id="btnDevice">仪器</button>
            <button class="btn-secondary" id="btnConsult" disabled>会诊</button>
            <button class="btn-ghost" id="btnFullChart">查看完整病历</button>
            <button class="btn-secondary" id="btnDischarge" style="color:var(--warn);">办理出院</button>
            <button class="btn-ghost" id="btnTransfer">收治入院/转床</button>
          </div>`;
            } else {
                narrativeHtml = `<div class="narrative-title">请选择患者</div>
          <div class="info-block"><p>点击右侧诊室/病床格子查看患者详情并处理。</p></div>`;
            }
            const opIndices = gameState.shiftType === 'night' ? [1, 2] : [1, 2, 3, 4, 5, 6];
            const notifHtml = '<div class="notification-stack" id="notifStack" aria-live="polite"></div>';
            container.innerHTML = `
        <div class="game-header">
          <div>
            <div class="dept-title">${deptName} · ${shiftLabel}</div>
            <div class="dept-sub">假如你是今天的值班医生</div>
          </div>
          <div>
            <div class="clock">${formatTime(gameState.gameMinutes)}</div>
            <div class="shift-info">${gameState.shiftType==='day'?'08:00–17:00':'17:00–次日 08:00'}${gameState.overtimeActive?' · 加班中':''}</div>
          </div>
        </div>
        <div class="notification-band">${notifHtml}</div>
        <div class="main-hud">
          <div class="left-narrative" id="leftNarrative">${narrativeHtml}</div>
          <div class="right-slots">
            <div class="slot-section"><h3>${gameState.shiftType === 'night' ? '急诊留观' : '门诊'}</h3><div class="slot-grid ${gameState.shiftType === 'night' ? 'night-op-grid' : ''}">${opIndices.map(i=>renderSlotCell('op-'+String(i).padStart(2,'0'), getPatientBySlot('op-'+String(i).padStart(2,'0')), i)).join('')}</div></div>
            <div class="slot-section"><h3>病房</h3><div class="slot-grid">${[1,2,3,4,5,6].map(i=>renderSlotCell('wd-'+String(i).padStart(2,'0'), getPatientBySlot('wd-'+String(i).padStart(2,'0')), i)).join('')}</div></div>
          </div>
        </div>
        <div class="bottom-rating-bar">
          <div class="rating-track"><div class="rating-pointer" id="ratingPointer"></div></div>
          <div class="rating-scale"><span>100</span><span>50</span><span>0</span><span>−50</span><span>−100</span></div>
          <div class="rating-current" id="ratingCurrent">当前 +100</div>
        </div>
        <div style="display:flex;gap:8px;justify-content:center;padding:6px 12px;flex-shrink:0;">
          <button class="btn-secondary" id="btnStandby15" style="min-height:36px;font-size:11px;padding:6px 10px;" ${gameState.overtimeActive ? 'disabled' : ''}>待命15分钟</button>
          <button class="btn-secondary" id="btnStandby30" style="min-height:36px;font-size:11px;padding:6px 10px;" ${gameState.overtimeActive ? 'disabled' : ''}>待命30分钟</button>
          <button class="btn-ghost" id="btnMenuLeave" style="min-height:36px;font-size:11px;">离开</button>
        </div>`;
            document.querySelectorAll('.slot-cell').forEach(el => {
                el.addEventListener('click', () => {
                    const key = el.dataset.slot;
                    const pat = getPatientBySlot(key);
                    if (pat) selectPatient(pat.uid, key);
                });
            });
            if (p) {
                document.getElementById('btnExam').addEventListener('click', () => openExamModal(p.uid));
                document.getElementById('btnDiag').addEventListener('click', () => openDiagnosisModal(p.uid));
                document.getElementById('btnDrug').addEventListener('click', () => openDrugModal(p.uid));
                document.getElementById('btnDevice').addEventListener('click', () => openDeviceModal(p.uid));
                document.getElementById('btnConsult').addEventListener('click', () => openConsultModal(p.uid));
                document.getElementById('btnFullChart').addEventListener('click', () => openFullChart(p.uid));
                document.getElementById('btnDischarge').addEventListener('click', () => handleDischarge(p.uid));
                document.getElementById('btnTransfer').addEventListener('click', () => handleTransfer(p.uid));
                if (!p.hasSeenPhysicalExam && document.getElementById('btnPhysicalExam')) {
                    document.getElementById('btnPhysicalExam').addEventListener('click', () => performPhysicalExam(p
                        .uid));
                }
                updateConsultButtonState(p);
            }
            document.getElementById('btnStandby15').addEventListener('click', () => standbyTime(15));
            document.getElementById('btnStandby30').addEventListener('click', () => standbyTime(30));
            document.getElementById('btnMenuLeave').addEventListener('click', () => {
                if (confirm('确定提前离岗？未处理的危重患者可能导致严重后果。')) {
                    endShift(true);
                }
            });
            updateShiftRatingDisplay();
            renderNotifications();
            attachAbbrevTipListeners();
            window.scrollTo(0, 0);
        }

        function renderSlotCell(slotKey, patient, index) {
            if (!patient) {
                const label = slotKey.startsWith('op-') ? '门诊' : '病房';
                return `<div class="slot-cell empty-slot" data-slot="${slotKey}">${label}${index}</div>`;
            }
            const tier = getSeverityTier(patient.complexity || 0);
            const isSelected = gameState.selectedPatientId === patient.uid;
            const faceId = getDisplayFace(patient.faceId, tier);
            const faceSvg = renderFace(faceId, 28);
            const slotLabel = slotKey.startsWith('op-') ?
                (gameState.shiftType === 'night' ? '急诊留观' + index : '门诊' + index) :
                '病房' + index + '床';
            let extraClass = `tier-${tier}`;
            if (patient.critical && !patient.stabilized) extraClass += ' critical-flash';
            if (isSelected) extraClass += ' selected';
            return `<div class="slot-cell ${extraClass}" data-slot="${slotKey}" title="${patient.name} · ${patient.label}">
        <span class="slot-face">${faceSvg}</span>
        <span class="slot-name">${patient.name}</span>
        <span class="slot-label">${patient.label}</span>
      </div>`;
        }

        function startShift() {
            // reset shift state
            resetShift();
            gameState.screen = 'game';
            gameState.startMinutes = getShiftRange(gameState.shiftType).start;
            gameState.endMinutes = gameState.shiftType === 'day' ? 17 * 60 : 8 * 60 + 24 * 60;
            gameState.gameMinutes = gameState.shiftType === 'day' ? 8 * 60 : 17 * 60;
            gameState.slotCap = gameState.shiftType === 'day' ? 12 : 8;
            spawnInitialPatients();
            renderScreen();
            saveGame();
        }

        function resetShift() {
            gameState.patients = [];
            gameState.notifications = [];
            gameState.extractedNotifId = null;
            gameState.shiftRating = 100;
            gameState.score = 0;
            gameState.wrongDiagnoses = 0;
            gameState.wrongTreatments = 0;
            gameState.deaths = 0;
            gameState.leftAgainstAdvice = 0;
            gameState.unstableDischarges = 0;
            gameState.harmfulExtras = 0;
            gameState.suboptimalExtras = 0;
            gameState.correctDiagnoses = 0;
            gameState.correctTreatments = 0;
            gameState.stabilizedCriticals = 0;
            gameState.successfulConsults = 0;
            gameState.unstablePrognosisCount = 0;
            gameState.handoffTips = [];
            gameState.usedCaseIds = new Set();
            gameState.scheduledEvents = [];
            gameState.waitingQueue = [];
            gameState.followups = [];
            gameState.overtimeActive = false;
            gameState.overtimeMinutes = 0;
            gameState.criticalSpawned = 0;
            gameState.usedHintsThisShift = gameState.settings.hintsEnabled;
            gameState.runFlags.usedHints = gameState.settings.hintsEnabled;
            gameState.selectedPatientId = null;
            gameState.pendingConsult = null;
            gameState.pendingDischargeId = null;
            gameState.pendingFullChartId = null;
            gameState.activeRunSnapshot = null;
            gameState.endedEarly = false;
        }

        function openSettingsModal() {
            let html = `<div class="modal-header"><h2>设置</h2><button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body">`;
            const items = [
                { key: 'hintsEnabled', label: '提示', desc: '开启后标出正确选项（本班得分×0.55）', type: 'toggle' },
                { key: 'abbrevTipsEnabled', label: '显示缩写提示', desc: '关闭后缩写不可点击', type: 'toggle' },
                { key: 'sfx', label: '音效', desc: '按钮与通知音效', type: 'toggle' },
                { key: 'music', label: '音乐', desc: '极简环境底噪', type: 'toggle' },
                { key: 'reduceMotion', label: '减少动效', desc: '与系统偏好并行', type: 'toggle' },
                { key: 'notifAutoDismissSec', label: '通知自动消失', desc: '秒', type: 'segmented', values: [5, 8, 12] },
                { key: 'fontScale', label: '界面文字', desc: '%', type: 'segmented', values: [90, 100, 110] },
                { key: 'keepUnreadInStack', label: '通知跳转后保留未读', desc: '默认关闭', type: 'toggle' }
            ];
            items.forEach(item => {
                const val = gameState.settings[item.key];
                if (item.type === 'toggle') {
                    html += `<div class="settings-row">
            <div><label>${item.label}</label><div class="settings-desc">${item.desc}</div></div>
            <button class="toggle-switch ${val?'on':''}" data-setting="${item.key}"></button>
          </div>`;
                } else if (item.type === 'segmented') {
                    let segHtml = '';
                    item.values.forEach(v => {
                        segHtml +=
                            `<button class="seg-btn ${val===v?'selected':''}" data-seg-key="${item.key}" data-seg-val="${v}">${v}</button>`;
                    });
                    html += `<div class="settings-row">
            <div><label>${item.label}</label><div class="settings-desc">${item.desc}</div></div>
            <div class="segmented">${segHtml}</div>
          </div>`;
                }
            });
            html += `<div class="settings-danger-zone">
                <h3>重置存档</h3>
                <p>清除全部进度、图鉴与设置，此操作不可恢复。</p>
                <button class="btn-danger" id="btnResetSave">重置存档</button>
            </div>`;
            html +=
                `</div><div class="modal-actions"><button class="btn-secondary" id="settingsClose">完成</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('settingsClose').addEventListener('click', () => {
                closeModal();
                saveGame();
                if (gameState.screen === 'game') renderHUD();
            });
            document.querySelectorAll('[data-setting]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.dataset.setting;
                    gameState.settings[key] = !gameState.settings[key];
                    btn.classList.toggle('on');
                    if (key === 'hintsEnabled' && gameState.screen === 'game') {
                        gameState.runFlags.usedHints = true;
                        gameState.usedHintsThisShift = true;
                    }
                    if (key === 'reduceMotion') applyMotionPreference();
                    if (key === 'music') {
                        if (gameState.settings.music) audioEngine.startMusic();
                        else audioEngine.stopMusic();
                    }
                    saveGame();
                });
            });
            document.querySelectorAll('.seg-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.dataset.segKey;
                    const val = parseInt(btn.dataset.segVal);
                    gameState.settings[key] = val;
                    document.querySelectorAll(`.seg-btn[data-seg-key="${key}"]`).forEach(b => b.classList
                        .remove('selected'));
                    btn.classList.add('selected');
                    if (key === 'fontScale') {
                        document.documentElement.style.setProperty('--font-scale', String(val / 100));
                    }
                    saveGame();
                });
            });
            document.getElementById('btnResetSave').addEventListener('click', () => {
                if (confirm('确定要重置所有存档吗？此操作不可恢复。')) {
                    localStorage.removeItem('dutyDoctorSim.save.v1');
                    location.reload();
                }
            });
            applyStaggerEntrance(document.querySelector('.modal-body'), '.settings-row, .settings-danger-zone', 8);
        }

        function attachAbbrevTipListeners() {
            const container = document.getElementById('screenContainer');
            if (!container) return;
            if (!gameState.settings.abbrevTipsEnabled) {
                container.querySelectorAll('.abbrev-tip').forEach(el => el.classList.add('hidden'));
                return;
            }
            container.querySelectorAll('.abbrev-tip').forEach(el => {
                if (el.dataset.tipBound) return;
                el.dataset.tipBound = 'true';
                el.addEventListener('click', (e) => {
                    e.stopPropagation();
                    showAbbrevTip(el);
                });
            });
        }

        function showAbbrevTip(triggerEl) {
            closeAbbrevPopover();
            const abbrevText = triggerEl.textContent.trim();
            const tip = ABBREV_TIPS.find(t => t.abbreviation.toLowerCase() === abbrevText.toLowerCase());
            if (!tip) return;
            const container = document.getElementById('abbrevPopoverContainer');
            if (!container) return;
            const rect = triggerEl.getBoundingClientRect();
            const popover = document.createElement('div');
            popover.className = 'abbrev-popover';
            popover.innerHTML = `<h5>${tip.abbreviation} · ${tip.zhFull}</h5>
        <p><strong>${tip.enFull}</strong></p>
        <p>${tip.meaning}</p>
        <p style="font-size:11px;">${tip.usage}</p>`;
            container.appendChild(popover);
            const popRect = popover.getBoundingClientRect();
            let top = rect.bottom + 4;
            let left = rect.left;
            if (top + popRect.height > window.innerHeight - 8) {
                top = rect.top - popRect.height - 4;
            }
            if (left + popRect.width > window.innerWidth - 8) {
                left = window.innerWidth - popRect.width - 8;
            }
            if (left < 8) left = 8;
            popover.style.top = top + 'px';
            popover.style.left = left + 'px';
            popover.addEventListener('click', (e) => {
                e.stopPropagation();
                closeAbbrevPopover();
            });
            document.addEventListener('click', closeAbbrevPopover, { once: true });
        }

        function renderHUD() {
            if (gameState.screen === 'game') renderGameHUD();
        }

        function saveGame() {
            if (gameState.screen === 'game') {
                gameState.activeRunSnapshot = buildActiveRunSnapshot();
            }
            const save = {
                version: 1,
                mode: gameState.mode,
                difficulty: gameState.difficulty,
                department: gameState.department,
                shiftNumber: gameState.shiftNumber,
                unlockedLevels: gameState.unlockedLevels,
                levelStars: gameState.levelStars,
                endlessBestShifts: gameState.endlessBestShifts,
                settings: gameState.settings,
                encyclopedia: gameState.encyclopedia || {},
                activeRun: gameState.activeRunSnapshot || null
            };
            try {
                localStorage.setItem('dutyDoctorSim.save.v1', JSON.stringify(save));
            } catch (error) {
                console.warn('存档写入失败', error);
            }
        }

        function loadGame() {
            try {
                const raw = localStorage.getItem('dutyDoctorSim.save.v1');
                if (raw) {
                    const save = JSON.parse(raw);
                    if (save.settings) gameState.settings = { ...gameState.settings, ...save.settings };
                    gameState.endlessBestShifts = save.endlessBestShifts || 0;
                    gameState.mode = save.mode || gameState.mode;
                    gameState.difficulty = save.difficulty || 'normal';
                    gameState.department = save.department || 'nephrology';
                    gameState.shiftNumber = save.shiftNumber || 1;
                    gameState.unlockedLevels = save.unlockedLevels || ['L01'];
                    gameState.levelStars = save.levelStars || {};
                    gameState.encyclopedia = save.encyclopedia || {};
                    gameState.activeRunSnapshot = save.activeRun || null;
                }
                applyMotionPreference();
                document.documentElement.style.setProperty('--font-scale', String((gameState.settings.fontScale || 100) / 100));
            } catch (e) {
                console.warn('Load game failed', e);
            }
        }

// ========== 从外部数据文件加载病例 ==========
function loadExternalCaseData() {
    return new Promise((resolve, reject) => {
        // 优先尝试加载 data/cases.js，该文件将 window.CASES_DATA 赋值为完整病例对象
        const script = document.createElement('script');
        script.src = 'data/cases.js';
        script.onload = () => {
            if (window.CASES_DATA) {
                resolve(window.CASES_DATA);
            } else {
                reject(new Error('CASES_DATA not defined'));
            }
        };
        script.onerror = () => {
            reject(new Error('data/cases.js 加载失败'));
        };
        document.head.appendChild(script);
    });
}

// 初始化游戏
async function initGame() {
    try {
        const data = await loadExternalCaseData();
        window.CASES_DATA = data;
        gameState.caseDataLoaded = Object.keys(data).length > 0;
    } catch (e) {
        console.error('病例数据加载失败', e);
        window.CASES_DATA = {};
        gameState.caseDataLoaded = false;
    }
    loadGame();
    renderScreen();
    // 页面点击关闭缩写弹窗
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.abbrev-tip') && !e.target.closest('.abbrev-popover')) {
            closeAbbrevPopover();
        }
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (document.querySelector('.abbrev-popover')) {
                closeAbbrevPopover();
            } else if (document.querySelector('.modal-backdrop')) {
                closeModal();
            }
            return;
        }
        if (event.key !== 'Tab') return;
        const modal = document.querySelector('.modal-panel');
        if (!modal) return;
        const focusable = Array.from(modal.querySelectorAll(
            'button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
        )).filter(element => !element.classList.contains('hidden'));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });
}

document.addEventListener('DOMContentLoaded', initGame);
