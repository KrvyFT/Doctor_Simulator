window.CASES_DATA = {
  "nephrology": [
    {
      "id": "neph_hyperkalemia_01",
      "department": "nephrology",
      "title": "血透后乏力心悸",
      "sex": "male",
      "ageRange": [
        45,
        70
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "高钾危象",
      "initialComplexity": -96,
      "initialFace": "F7",
      "chiefComplaint": "「透完还是心跳得慌，手脚发麻。」",
      "medicalRecord": "维持性血透患者，本次透后乏力心悸；K+ 危急值；心电图见高尖 T 波。",
      "patientStatement": "「透完还是心跳得慌，手脚发麻。」",
      "physicalExam": "血压 150/88，心率偏慢，双肺底少许湿啰音，双下肢轻度水肿。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -96,
        -92,
        -50
      ],
      "labelProgression": [
        "高钾危象",
        "重度高钾血症",
        "高钾缓解"
      ],
      "exams": [
        {
          "id": "cmp",
          "result": "血钾危急值",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "ecg",
          "result": "高尖 T 波/传导异常",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "renal",
          "result": "CKD 5 期",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "hyperk",
          "label": "重度高钾血症",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "hypogly",
          "label": "低血糖",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "acs",
          "label": "急性冠脉综合征",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "hypocal",
          "label": "低钙抽搐",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "dds",
          "label": "透析失衡综合征",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "hyperk",
      "correctDrugIds": [
        "caglu_iv",
        "insulin_r",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "magnesium_asp",
        "kcl_iv"
      ],
      "correctDeviceIds": [
        "hd_machine",
        "monitor_multi"
      ],
      "handoffTip": "紧急降钾并血透，心电监护。",
      "deteriorationStep": -10,
      "deteriorationInterval": 35,
      "baseCaseId": "neph_hyperkalemia_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚，退休；病史由本人及家属陈述",
        "chiefComplaintFormal": "血液透析后乏力、心悸数小时",
        "presentIllness": "维持性血液透析 3 年，本次透析结束后约 2 小时出现乏力、心悸、四肢麻木感，急诊就诊。近期饮食控制不佳，可有高钾饮食。",
        "pastHistory": "慢性肾脏病 5 期，规律血透；高血压；否认冠心病支架史",
        "allergyHistory": "青霉素皮试阴性史；否认其他药物过敏",
        "personalHistory": "既往吸烟已戒；否认酗酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "母亲有高血压",
        "physicalExam": "T 36.5℃ P 48–60 次/分（可慢） R 20 次/分 BP 150/88 mmHg。急性病容；双肺底少许湿啰音；双下肢轻度水肿。",
        "specialtyExam": "心电监护下可见高尖 T 波倾向（以检查回报为准）",
        "auxExamsOnArrival": "急诊「血钾危急值；心电图示高尖 T 波」",
        "preArrivalImpression": "电解质紊乱待查，心律失常？",
        "arrivalPlanNote": "心电监护，急复查电解质与心电图，评估紧急降钾与透析",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "neph_iga_01",
      "department": "nephrology",
      "title": "反复上感后肉眼血尿",
      "sex": "male",
      "ageRange": [
        24,
        36
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "血尿待查",
      "initialComplexity": -32,
      "initialFace": "F3",
      "chiefComplaint": "「医生，我小便又红了。」",
      "medicalRecord": "男，28 岁。反复上感后肉眼血尿 1 年。BP 128/78。轻微眼睑水肿。无结石史。",
      "patientStatement": "「每次感冒后尿就像洗肉水，自己查过尿常规蛋白也有点。」",
      "physicalExam": "咽稍红，双肾区无叩痛，双下肢不肿。",
      "faceProgression": [
        "F3",
        "F2",
        "F3"
      ],
      "complexityProgression": [
        -32,
        -22,
        -35
      ],
      "labelProgression": [
        "血尿待查",
        "IgA肾病可疑",
        "血尿待查"
      ],
      "exams": [
        {
          "id": "ua",
          "result": "红细胞++++、畸形红细胞为主",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "renal",
          "result": "大致正常",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "us_renal",
          "result": "双肾大小可，未见明显结石",
          "displayName": "肾脏超声检查（肾脏 US）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "iga",
          "label": "IgA肾病可疑",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "stone",
          "label": "泌尿系结石",
          "correct": false,
          "primaryDept": "urology"
        },
        {
          "id": "uti",
          "label": "急性膀胱炎",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "exercise",
          "label": "运动性血尿",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "agn",
          "label": "急性肾小球肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "iga",
      "correctDrugIds": [
        "amlodipine"
      ],
      "decoyDrugIds": [
        "methylpred_iv",
        "kcl_iv"
      ],
      "correctDeviceIds": [],
      "handoffTip": "门诊随访，告知肾穿刺利弊。",
      "deteriorationStep": -8,
      "deteriorationInterval": 60,
      "baseCaseId": "neph_iga_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复上感后肉眼血尿 1 年，再发 2 天",
        "presentIllness": "患者近 1 年来于上呼吸道感染后反复出现洗肉水样尿，持续 1–3 天后转清。本次感冒后第 2 日再发肉眼血尿，伴轻度腰酸，无发热、无肾绞痛、无排尿中断。自行查尿常规示潜血与蛋白阳性。",
        "pastHistory": "否认高血压、糖尿病、结石手术及慢性肾病史。否认结核、肝炎。",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "无吸烟；偶饮啤酒；职员；否认疫区旅居",
        "maritalObstetricHistory": "未婚未育",
        "familyHistory": "父母体健，否认遗传性肾病及耳聋家族史",
        "physicalExam": "T 36.7℃ P 76 次/分 R 18 次/分 BP 128/78 mmHg。咽稍红，扁桃体不大。双肺清。腹软，双肾区无叩痛，双下肢无水肿。",
        "specialtyExam": "泌尿系专科：外生殖器无异常；膀胱区不胀。",
        "auxExamsOnArrival": "自行外院「尿常规：红细胞++++，蛋白+」",
        "preArrivalImpression": "血尿待查（肾炎？结石？）",
        "arrivalPlanNote": "建议完善尿沉渣、肾功能与泌尿系影像后进一步诊治",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构；参考视频叙事气质"
      },
      "sourceNote": "教学虚构；参考视频叙事气质"
    },
    {
      "id": "neph_ns_edema_01",
      "department": "nephrology",
      "title": "双下肢水肿",
      "sex": "female",
      "ageRange": [
        40,
        50
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "双下肢水肿",
      "initialComplexity": -42,
      "initialFace": "F3",
      "chiefComplaint": "「腿肿得穿不了鞋，尿还有泡。」",
      "medicalRecord": "女，约 40–50 岁。对称双下肢水肿 1 月，泡沫尿；无端坐呼吸。",
      "patientStatement": "「站久了更肿，体重往上走。」",
      "physicalExam": "T 36.2℃ P 90 次/分 R 18 次/分 BP 120/80 mmHg。双下肢重度凹陷性水肿。",
      "faceProgression": [
        "F3",
        "F4",
        "F3"
      ],
      "complexityProgression": [
        -42,
        -48,
        -38
      ],
      "labelProgression": [
        "双下肢水肿",
        "肾病综合征待查",
        "水肿待查"
      ],
      "exams": [
        {
          "id": "ua",
          "result": "蛋白尿阳性",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "albumin",
          "result": "白蛋白降低",
          "displayName": "albumin",
          "timeCost": 20
        },
        {
          "id": "lip",
          "result": "血脂可升高",
          "displayName": "血脂面板（血脂）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "可正常或轻度异常",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "us_abd",
          "result": "肝脾大致正常",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ns",
          "label": "肾病综合征待查",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "cardiac_edema",
          "label": "心源性水肿",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "hepatic_edema",
          "label": "肝源性水肿",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "hypothyroid_edema",
          "label": "甲状腺功能减退水肿",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "angioedema",
          "label": "血管性水肿",
          "correct": false,
          "primaryDept": "dermatology"
        }
      ],
      "correctDiagnosisId": "ns",
      "correctDrugIds": [
        "furosemide_tab",
        "pred_tab"
      ],
      "decoyDrugIds": [
        "metoprolol",
        "lactulose"
      ],
      "correctDeviceIds": [
        "urine_monitor",
        "bp_monitor"
      ],
      "handoffTip": "完善尿蛋白与白蛋白；利尿对症，激素按病因。",
      "deteriorationStep": -8,
      "deteriorationInterval": 50,
      "baseCaseId": "neph_ns_edema_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "双下肢水肿 1 个月",
        "presentIllness": "1 月来对称性双下肢水肿，久站加重，近 2 周加重，体重增加。可有泡沫尿。无胸闷端坐呼吸。",
        "pastHistory": "既往无特殊",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "精神胃纳可",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "T 36.2℃ P 90 次/分 R 18 次/分 BP 120/80 mmHg。双眼睑可无肿，双下肢重度凹陷性水肿。",
        "specialtyExam": "肾内：移动性浊音可阴性",
        "auxExamsOnArrival": "外院尿蛋白阳性（教学）",
        "preArrivalImpression": "水肿待查（肾？心？肝？）",
        "arrivalPlanNote": "完善尿蛋白定量、白蛋白、血脂与肾功等",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自南方医科大学珠江医院肾病科 CBL 教学病例公开材料精神（爱课平台 PDF，登录墙导致全文受限），已去标识"
      },
      "sourceNote": "改编自南方医科大学珠江医院肾病科 CBL 教学病例公开材料精神（爱课平台 PDF，登录墙导致全文受限），已去标识"
    },
    {
      "id": "neph_obstructive_01",
      "department": "nephrology",
      "title": "少尿、下腹胀",
      "sex": "male",
      "ageRange": [
        42,
        55
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "少尿待查",
      "initialComplexity": -56,
      "initialFace": "F4",
      "chiefComplaint": "「这两天几乎没尿，肚子也胀。」",
      "medicalRecord": "男，46 岁。前列腺增生史。近 2 日少尿、腹胀。BP 148/92，轻度双下肢水肿。",
      "patientStatement": "「排尿费力好几个月了，这两天尿突然变少，小肚子鼓鼓的。」",
      "physicalExam": "耻骨上区膨隆、压痛，双肾区轻叩痛。",
      "faceProgression": [
        "F4",
        "F5",
        "F6"
      ],
      "complexityProgression": [
        -56,
        -68,
        -75
      ],
      "labelProgression": [
        "少尿待查",
        "梗阻性急性肾损伤",
        "急性肾损伤"
      ],
      "exams": [
        {
          "id": "renal",
          "result": "Cr 升高",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "注意钾",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "us_renal",
          "result": "膀胱胀满、双肾积水",
          "displayName": "肾脏超声检查（肾脏 US）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "obstructive",
          "label": "梗阻性急性肾损伤",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "prerenal",
          "label": "肾前性急性肾损伤",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "rpg",
          "label": "急进性肾小球肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "ain",
          "label": "药物性间质性肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "ckd",
          "label": "慢性肾脏病急性加重",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "obstructive",
      "correctDrugIds": [
        "ns_iv"
      ],
      "decoyDrugIds": [
        "furosemide_iv",
        "magnesium_asp"
      ],
      "correctDeviceIds": [
        "catheter_kit",
        "urine_monitor"
      ],
      "handoffTip": "导尿减压，请肾内科会诊。",
      "deteriorationStep": -12,
      "deteriorationInterval": 50,
      "baseCaseId": "neph_obstructive_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚，职员；病史由本人陈述",
        "chiefComplaintFormal": "少尿、下腹胀 2 天",
        "presentIllness": "前列腺增生症状（排尿费力、尿线细）数月。近 2 日尿量明显减少，下腹胀满进行性加重，伴恶心，无高热。今日急诊就诊。",
        "pastHistory": "前列腺增生；否认慢性肾病透析史；否认腹部手术",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "吸烟 15 年已戒 2 年；否认酗酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认类似病史",
        "physicalExam": "T 36.8℃ P 92 次/分 R 20 次/分 BP 148/92 mmHg。耻骨上区膨隆、轻压痛，双肾区轻叩痛，双下肢轻度凹陷性水肿。",
        "specialtyExam": "直肠指检（游戏简化文字）：前列腺增大质韧，中央沟变浅（教学描述）",
        "auxExamsOnArrival": "急诊「血肌酐升高；床旁超声示膀胱胀满、双肾积水」",
        "preArrivalImpression": "急性肾损伤待查，梗阻？",
        "arrivalPlanNote": "评估导尿减压与泌尿外科协助指征；监测电解质",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "neph_oxalate_aki_01",
      "department": "nephrology",
      "title": "乏力少尿待查",
      "sex": "female",
      "ageRange": [
        45,
        55
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "乏力少尿待查",
      "initialComplexity": -72,
      "initialFace": "F6",
      "chiefComplaint": "「吵完架喝了很多酒，后来没劲儿，尿也少了。」",
      "medicalRecord": "女，约 45–55 岁。争吵后大量饮酒约 500 ml，乏力纳差 1 周、少尿 2 天；外院肌酐显著升高。否认慢性肾病。",
      "patientStatement": "「就喝了半斤多白酒，后来越来越没劲，这两天尿很少。」",
      "physicalExam": "T 36.4℃ P 72 次/分 R 19 次/分 BP 130/85 mmHg。轻度贫血貌，双肾区无叩痛，双下肢无水肿。",
      "faceProgression": [
        "F6",
        "F5",
        "F6"
      ],
      "complexityProgression": [
        -72,
        -65,
        -78
      ],
      "labelProgression": [
        "乏力少尿待查",
        "急性肾损伤",
        "草酸盐肾病相关"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "轻度贫血可有",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "renal",
          "result": "肌酐显著升高",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "注意钾与酸中毒",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "ua",
          "result": "可有血尿蛋白尿",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "us_renal",
          "result": "排除明显积水",
          "displayName": "肾脏超声检查（肾脏 US）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "oxalate_aki",
          "label": "急性肾损伤（草酸盐肾病相关）",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "prerenal_aki",
          "label": "肾前性急性肾损伤",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "rpg",
          "label": "急进性肾小球肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "obstructive_aki",
          "label": "梗阻性肾病",
          "correct": false,
          "primaryDept": "urology"
        },
        {
          "id": "atn_toxic",
          "label": "急性肾小管坏死（毒物相关）",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "oxalate_aki",
      "correctDrugIds": [
        "ns_iv"
      ],
      "decoyDrugIds": [
        "magnesium_asp",
        "kcl_iv"
      ],
      "correctDeviceIds": [
        "hd_machine",
        "urine_monitor"
      ],
      "handoffTip": "评估透析指征与容量；高钾时不要盲目补钾。",
      "deteriorationStep": -12,
      "deteriorationInterval": 45,
      "baseCaseId": "neph_oxalate_aki_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "乏力纳差 1 周，少尿 2 天",
        "presentIllness": "争吵后大量饮酒约 500 ml，随后乏力纳差，近 2 日少尿。当地查肌酐显著升高。否认慢性肾病史。",
        "pastHistory": "否认高血压糖尿病慢性肾病；否认毒物接触（除本次饮酒）",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "BMI 偏低；否认疫区旅居",
        "maritalObstetricHistory": "已婚已育；已绝经（教学设定）",
        "familyHistory": "否认遗传性肾病家族史",
        "physicalExam": "T 36.4℃ P 72 次/分 R 19 次/分 BP 130/85 mmHg。轻度贫血貌，双眼睑无水肿，心肺腹无特殊，双下肢无水肿。",
        "specialtyExam": "肾内：双肾区无叩痛",
        "auxExamsOnArrival": "外院「尿素氮与肌酐显著升高」；尿检可有血尿蛋白尿白细胞尿",
        "preArrivalImpression": "急性肾损伤待查",
        "arrivalPlanNote": "评估透析指征、补液、完善免疫与影像；必要时肾活检【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自公开病例「急性肾损伤伴草酸盐沉积 1 例」（徐州医科大学学报），已去标识"
      },
      "sourceNote": "改编自公开病例「急性肾损伤伴草酸盐沉积 1 例」（徐州医科大学学报），已去标识"
    },
    {
      "id": "neph_pulmonary_renal_01",
      "department": "nephrology",
      "title": "咯血伴少尿肌酐飙升",
      "sex": "male",
      "ageRange": [
        25,
        55
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "咯血伴少尿肌酐飙升",
      "initialComplexity": -92,
      "initialFace": "F7",
      "chiefComplaint": "「咳血，尿也越来越少，喘不上气。」",
      "medicalRecord": "青壮年。数日进展性少尿、肌酐急剧升高，伴咯血与呼吸困难。到院时 SpO2 偏低、需吸氧，生命体征不稳定。",
      "patientStatement": "「痰里带血，尿像酱油，胸口发紧。」",
      "physicalExam": "T 37.8℃ P 110 次/分 R 28 次/分 BP 150/95 mmHg SpO2 88%。呼吸急促，双肺湿啰音，双下肢可无水肿。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -92,
        -85,
        -55
      ],
      "labelProgression": [
        "咯血伴少尿肌酐飙升",
        "肺肾综合征",
        "肺肾综合征缓解"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "贫血可有；白细胞可升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "renal",
          "result": "肌酐急剧升高",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "可有高钾",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "ua",
          "result": "大量血尿蛋白尿",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "双肺弥漫浸润影",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "anti_gbm",
          "result": "抗 GBM / ANCA 待回报",
          "displayName": "抗肾小球基底膜抗体（抗 GBM）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "pulmonary_renal",
          "label": "肺肾综合征（急进性肾小球肾炎伴肺泡出血倾向）",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "cap_aki",
          "label": "重症肺炎伴急性肾损伤",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "cardiogenic_edema",
          "label": "心源性肺水肿",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "tb_hemoptysis",
          "label": "肺结核咯血",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "goodpasture_vs_anca",
          "label": "单纯上呼吸道感染",
          "correct": false,
          "primaryDept": "general_internal"
        }
      ],
      "correctDiagnosisId": "pulmonary_renal",
      "correctDrugIds": [
        "methylpred_iv",
        "ns_iv",
        "caglu_iv"
      ],
      "decoyDrugIds": [
        "aspirin",
        "heparin",
        "kcl_iv"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "hd_machine"
      ],
      "handoffTip": "评估紧急透析与免疫抑制；抗凝/抗血小板有害；气道与氧合优先。",
      "deteriorationStep": -14,
      "deteriorationInterval": 30,
      "baseCaseId": "neph_pulmonary_renal_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人及家属陈述",
        "chiefComplaintFormal": "咯血伴少尿、呼吸困难 3 天",
        "presentIllness": "近数日少尿加重，咯鲜红色血痰，呼吸困难进行性加重。外院肌酐显著升高。无明显胸外伤。",
        "pastHistory": "否认慢性肾病透析史；否认明确结缔组织病史",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "偶吸烟；否认粉尘职业接触",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认遗传性肾病家族史",
        "physicalExam": "呼吸急促，低氧，双肺湿啰音；血压升高；少尿",
        "specialtyExam": "肾内：评估容量与透析指征；呼吸：评估咯血与氧合",
        "auxExamsOnArrival": "外院「肌酐显著升高；胸片渗出」",
        "preArrivalImpression": "咯血伴急性肾损伤待查",
        "arrivalPlanNote": "吸氧监护，完善免疫学与影像，评估透析与专科会诊【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "neph_pyelo_01",
      "department": "nephrology",
      "title": "尿痛后发热腰痛",
      "sex": "female",
      "ageRange": [
        25,
        40
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "尿痛后发热腰痛",
      "initialComplexity": -58,
      "initialFace": "F5",
      "chiefComplaint": "「小便又频又痛，后来右边腰也痛，还发烧。」",
      "medicalRecord": "育龄女性。外出后先有尿频、尿急、尿痛和肉眼血尿；1 天后右侧腰痛，伴发热、畏寒，偶有恶心。青霉素过敏。",
      "patientStatement": "「自己吃了清热的药没好，后来腰也疼，身上发冷。」",
      "physicalExam": "T 38.9℃ P 110 次/分 R 22 次/分 BP 130/65 mmHg。右肾区叩痛，腹软，双下肢不肿。",
      "faceProgression": [
        "F5",
        "F6",
        "F4"
      ],
      "complexityProgression": [
        -58,
        -68,
        -50
      ],
      "labelProgression": [
        "尿痛后发热腰痛",
        "急性肾盂肾炎",
        "肾盂肾炎好转"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞明显升高，中性粒细胞为主",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "ua",
          "result": "白细胞增多，可有红细胞",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "us_renal",
          "result": "肾、输尿管、膀胱未见明显异常",
          "displayName": "肾脏超声检查（肾脏 US）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "大致正常或轻度异常",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "culture_blood",
          "result": "可阳性（教学）",
          "displayName": "血培养（血培养）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "pyelo",
          "label": "急性肾盂肾炎",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "cystitis",
          "label": "急性下尿路感染",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "urolith",
          "label": "泌尿系结石",
          "correct": false,
          "primaryDept": "urology"
        },
        {
          "id": "agn",
          "label": "急性肾小球肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "appendicitis",
          "label": "急性阑尾炎",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "pyelo",
      "correctDrugIds": [
        "ceftriaxone"
      ],
      "decoyDrugIds": [
        "penicillin_g",
        "acetaminophen"
      ],
      "correctDeviceIds": [
        "bp_monitor",
        "urine_monitor"
      ],
      "handoffTip": "抗感染并评估是否需要住院；青霉素过敏，不要选青霉素类。",
      "deteriorationStep": -12,
      "deteriorationInterval": 45,
      "baseCaseId": "neph_pyelo_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "尿频、尿急、尿痛 4 天，右侧腰痛伴发热 1 天",
        "presentIllness": "外出旅游后出现尿频、尿急、尿痛，伴肉眼血尿，无血凝块。自服中成药后缓解不明显。1 天前出现右侧腰痛，伴发热、畏寒，偶有恶心，无呕吐。",
        "pastHistory": "剖宫产史；否认结石手术史",
        "allergyHistory": "青霉素过敏",
        "personalHistory": "无吸烟、饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "母亲有糖尿病",
        "physicalExam": "T 38.9℃ P 110 次/分 R 22 次/分 BP 130/65 mmHg。腹平软，右肾区叩痛，双下肢不肿。",
        "specialtyExam": "肾内：右肾区叩击痛阳性",
        "auxExamsOnArrival": "血白细胞升高；尿白细胞增多；腹部超声未见明显梗阻",
        "preArrivalImpression": "尿路感染待查，上尿路？",
        "arrivalPlanNote": "抗感染、补液、监测体温与尿量【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自重庆医科大学尿路感染标准化病人病例，已去标识"
      },
      "sourceNote": "改编自重庆医科大学尿路感染标准化病人病例，已去标识"
    },
    {
      "id": "neph_rhabdo_01",
      "department": "nephrology",
      "title": "运动后肌痛伴深色尿",
      "sex": "male",
      "ageRange": [
        20,
        35
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "肌痛伴深色尿",
      "initialComplexity": -16,
      "initialFace": "F3",
      "chiefComplaint": "「医生，我小便的颜色又变深了，腿也痛。」",
      "medicalRecord": "男，32 岁。既往体健，无肾病史，无长期用药，无药物过敏。今日因运动后肌痛、尿色加深就诊。",
      "patientStatement": "「医生，我昨天骑完动感单车，今天腿特别疼，小便颜色像可乐。」",
      "physicalExam": "双侧下肢肌肉压痛，血压正常，无水肿。",
      "faceProgression": [
        "F3",
        "F5",
        "F6"
      ],
      "complexityProgression": [
        -16,
        -65,
        -80
      ],
      "labelProgression": [
        "肌痛伴深色尿",
        "横纹肌溶解",
        "横纹肌溶解"
      ],
      "exams": [
        {
          "id": "ck",
          "result": "CK 显著升高（示例 28400 U/L）",
          "displayName": "肌酸激酶（CK）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "肌酐轻至中度升高",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "注意电解质",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "rhabdo",
          "label": "横纹肌溶解",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "iga",
          "label": "IgA肾病急性发作",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "uti",
          "label": "急性尿路感染",
          "correct": false,
          "primaryDept": "urology"
        },
        {
          "id": "ain",
          "label": "急性间质性肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "stone",
          "label": "泌尿系结石",
          "correct": false,
          "primaryDept": "urology"
        }
      ],
      "correctDiagnosisId": "rhabdo",
      "correctDrugIds": [
        "ns_iv",
        "na_bicarb"
      ],
      "decoyDrugIds": [
        "atorvastatin",
        "kcl_iv"
      ],
      "correctDeviceIds": [
        "urine_monitor"
      ],
      "handoffTip": "注意监测肾功能与尿量，警惕急性肾损伤。",
      "deteriorationStep": -12,
      "deteriorationInterval": 50,
      "baseCaseId": "neph_rhabdo_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "运动后双侧下肢疼痛伴尿色加深 1 天",
        "presentIllness": "昨日长时间骑行训练后出现双下肢明显酸痛、乏力，今日尿色加深如浓茶，无发热、无排尿中断及结石史。起病后精神可，食欲一般，饮水量偏少。",
        "pastHistory": "既往体健；近期服用阿托伐他汀钙片（立普妥）作血脂管理（教学设定）；否认肾病",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "无吸烟；偶饮酒；业余运动爱好者",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "父母体健，否认类似肌病史",
        "physicalExam": "T 36.6℃ P 88 次/分 R 18 次/分 BP 122/76 mmHg。双侧大腿肌肉压痛，无水肿；尿色深。",
        "specialtyExam": "四肢肌力大致正常，无感觉平面",
        "auxExamsOnArrival": "外院「尿常规：潜血（+++）」",
        "preArrivalImpression": "运动后肌痛、深色尿待查",
        "arrivalPlanNote": "建议完善肌酶、肾功能、电解质等检查后进一步诊治",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "教学虚构；参考横纹肌溶解公开教学材料精神改编"
      },
      "sourceNote": "教学虚构；参考横纹肌溶解公开教学材料精神改编"
    },
    {
      "id": "neph_dkd_01",
      "department": "nephrology",
      "title": "泡沫尿伴水肿乏力",
      "sex": "male",
      "ageRange": [
        52,
        68
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "蛋白尿伴水肿",
      "initialComplexity": -36,
      "initialFace": "F3",
      "chiefComplaint": "「糖尿病十几年了，近三个月尿里泡沫多、腿也肿，上楼发慌。」",
      "medicalRecord": "2 型糖尿病 12 年，高血压 5 年未规律控制；近 3 月双下肢指凹性水肿伴泡沫尿，近 2 周活动后乏力气短。",
      "patientStatement": "「尿里泡沫半天消不掉，小腿一按一个坑，最近干点活就喘。」",
      "physicalExam": "T 36.5℃ P 88 次/分 R 20 次/分 BP 158/98 mmHg。睑结膜苍白，双肺清，心律齐，双下肢中度指凹性水肿。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -36,
        -26,
        -46
      ],
      "labelProgression": [
        "蛋白尿伴水肿",
        "糖尿病肾病3期",
        "蛋白尿加重"
      ],
      "exams": [
        {
          "id": "ua",
          "result": "尿蛋白 3+，尿糖 3+，镜检红细胞 0-2/HP",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "urine_protein",
          "result": "24h 尿蛋白定量 4.2 g（大量蛋白尿）",
          "displayName": "尿蛋白定量（24h 尿蛋白）",
          "timeCost": 30
        },
        {
          "id": "renal",
          "result": "Scr 210 μmol/L，BUN 11.5 mmol/L",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "egfr",
          "result": "eGFR 35 ml/min/1.73m²（CKD 3b 期）",
          "displayName": "估算肾小球滤过率（eGFR）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "Hb 88 g/L（正细胞正色素中度肾性贫血）",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "hba1c",
          "result": "HbA1c 8.6%（血糖控制欠佳）",
          "displayName": "糖化血红蛋白（HbA1c）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "dkd",
          "label": "糖尿病肾脏病（合并肾性贫血）",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "iga_neph",
          "label": "IgA 肾病",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "hf_edema",
          "label": "慢性心力衰竭",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "ida_only",
          "label": "单纯缺铁性贫血",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "hypothyroid_edema",
          "label": "甲状腺功能减退水肿",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "dkd",
      "correctDrugIds": [
        "irbesartan",
        "dapagliflozin",
        "epoetin"
      ],
      "decoyDrugIds": [
        "ibuprofen",
        "kcl_iv"
      ],
      "correctDeviceIds": [],
      "handoffTip": "DKD 首选 ARB+SGLT2i 护肾降蛋白尿，合并肾性贫血予促红素，避用肾毒性 NSAIDs。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "neph_dkd_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "发现糖尿病 12 年，双下肢水肿伴泡沫尿 3 月，乏力 2 周",
        "presentIllness": "12 年前确诊 2 型糖尿病，近期自行减药致空腹血糖波动于 9–11 mmol/L。3 月前起出现双下肢凹陷性水肿及持久泡沫尿，伴血压升高；2 周来活动后心悸乏力、面色苍白，无肉眼血尿。",
        "pastHistory": "2 型糖尿病 12 年；高血压 5 年，最高 160/95 mmHg；眼底示背景期糖尿病视网膜病变",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "不吸烟，偶饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "母亲有 2 型糖尿病史",
        "physicalExam": "T 36.5℃ P 88 次/分 R 20 次/分 BP 158/98 mmHg。贫血貌，睑结膜苍白，双肺清，双下肢中度指凹性水肿。",
        "specialtyExam": "肾脏：双肾区无叩痛；眼底见微动脉瘤及小出血点",
        "auxExamsOnArrival": "24h 尿蛋白 4.2 g，Scr 210 μmol/L，eGFR 35，Hb 88 g/L，HbA1c 8.6%",
        "preArrivalImpression": "糖尿病肾脏病（CKD 3b 期）、高血压、肾性贫血",
        "arrivalPlanNote": "低盐优质低蛋白饮食；启动 ARB 联合 SGLT2 抑制剂心肾保护，规范纠正肾性贫血并复查血钾肌酐【审】",
        "recordSignedBy": "肾内科门诊医师（系统）",
        "sourceNote": "改编自《中国糖尿病肾脏病防治指南》及 KDIGO 临床教学标准化病人病例，已去标识"
      },
      "sourceNote": "改编自《中国糖尿病肾脏病防治指南》及 KDIGO 临床教学标准化病人病例，已去标识"
    },
    {
      "id": "neph_hyperuricemia_ckd_01",
      "department": "nephrology",
      "title": "反复关节痛伴血肌酐轻升",
      "sex": "male",
      "ageRange": [
        38,
        55
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "高尿酸伴肾损",
      "initialComplexity": -28,
      "initialFace": "F2",
      "chiefComplaint": "「痛风老犯，这次查体说尿酸快六百，肌酐也高了。」",
      "medicalRecord": "反复第一跖趾关节痛风发作 5 年，耳轮触及痛风石；目前关节间歇期无急性红肿，门诊复查高尿酸伴 eGFR 轻度下降。",
      "patientStatement": "「以前疼了才吃止痛药，不疼就没管，没想到把肾也伤了。」",
      "physicalExam": "T 36.6℃ P 76 次/分 R 17 次/分 BP 138/86 mmHg。左耳轮见 2 枚黄白色皮下痛风石，双足关节目前无明显红肿压痛，双下肢无水肿。",
      "faceProgression": [
        "F2",
        "F1",
        "F3"
      ],
      "complexityProgression": [
        -28,
        -18,
        -38
      ],
      "labelProgression": [
        "高尿酸伴肾损",
        "痛风性肾病",
        "肾功能波动"
      ],
      "exams": [
        {
          "id": "uric_acid",
          "result": "血尿酸 565 μmol/L（显著升高）",
          "displayName": "血尿酸（UA）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "Scr 124 μmol/L，BUN 8.4 mmol/L",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "ua",
          "result": "尿 pH 5.2（偏酸），尿蛋白 1+，可见尿酸盐结晶",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "us_renal",
          "result": "双肾髓质回声增强，右肾见 4 mm 细小结石",
          "displayName": "肾脏超声检查（肾脏 US）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "gout_nephropathy",
          "label": "慢性痛风性肾病（高尿酸血症）",
          "correct": true,
          "primaryDept": "nephrology"
        },
        {
          "id": "acute_pyelo",
          "label": "急性肾盂肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "ra_kidney",
          "label": "类风湿关节炎",
          "correct": false,
          "primaryDept": "immunology"
        },
        {
          "id": "nephrotic",
          "label": "原发性肾病综合征",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "bph_retention",
          "label": "前列腺增生致梗阻性肾病",
          "correct": false,
          "primaryDept": "urology"
        }
      ],
      "correctDiagnosisId": "gout_nephropathy",
      "correctDrugIds": [
        "febuxostat",
        "sodium_bicarb_tab"
      ],
      "decoyDrugIds": [
        "ibuprofen",
        "hydrochlorothiazide"
      ],
      "correctDeviceIds": [],
      "handoffTip": "痛风性肾病伴结石选非布司他降尿酸+碳酸氢钠碱化尿液，避免噻嗪类利尿剂及反复 NSAIDs。",
      "deteriorationStep": -7,
      "deteriorationInterval": 60,
      "baseCaseId": "neph_hyperuricemia_ckd_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复关节肿痛 5 年，发现血尿酸及肌酐升高 1 月",
        "presentIllness": "5 年来反复夜间第一跖趾关节红肿热痛，每年发作 4 次以上，既往仅发作时自服止痛药，未规律降尿酸。1 月前体检发现血尿酸 565 μmol/L、血肌酐轻度升高，现处于关节间歇期就诊。",
        "pastHistory": "高尿酸血症、痛风 5 年；高血压 2 年",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "喜食海鲜及啤酒，已建议严格戒酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "兄长有痛风史",
        "physicalExam": "T 36.6℃ P 76 次/分 R 17 次/分 BP 138/86 mmHg。左耳轮见米粒大小痛风石，四肢关节无红肿。",
        "specialtyExam": "肾脏：双肾区无叩痛，输尿管行程无压痛",
        "auxExamsOnArrival": "血尿酸 565 μmol/L，Scr 124 μmol/L，尿 pH 5.2，肾脏超声见右肾小结石",
        "preArrivalImpression": "痛风性肾病、高尿酸血症伴痛风石",
        "arrivalPlanNote": "低嘌呤饮食与充足饮水；启动非布司他长期达标降尿酸（目标 <300 μmol/L）并碱化尿液，禁盲目用噻嗪利尿剂及 NSAIDs【审】",
        "recordSignedBy": "肾内科门诊医师（系统）",
        "sourceNote": "改编自《中国高尿酸血症与痛风诊疗指南》慢性痛风性肾病公开教学病例，已去标识"
      },
      "sourceNote": "改编自《中国高尿酸血症与痛风诊疗指南》慢性痛风性肾病公开教学病例，已去标识"
    }
  ],
  "cardiology": [
    {
      "id": "card_acs_01",
      "department": "cardiology",
      "title": "胸骨后压榨性疼痛",
      "sex": "male",
      "ageRange": [
        55,
        70
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "胸痛待查",
      "initialComplexity": -85,
      "initialFace": "F6",
      "chiefComplaint": "「胸口像石头压着，出冷汗。」",
      "medicalRecord": "男，62 岁，吸烟、高血压。疼痛持续 >20 分钟。",
      "patientStatement": "「含了硝酸甘油一片不太行，现在左胳膊也麻。」",
      "physicalExam": "急性病容，双肺可有湿啰音。",
      "faceProgression": [
        "F6",
        "F7",
        "F9"
      ],
      "complexityProgression": [
        -85,
        -90,
        -55
      ],
      "labelProgression": [
        "胸痛待查",
        "ACS",
        "心梗后"
      ],
      "exams": [
        {
          "id": "ecg",
          "result": "ST 段改变",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "ctn",
          "result": "肌钙蛋白升高",
          "displayName": "肌钙蛋白（cTn）",
          "timeCost": 20
        },
        {
          "id": "cxr",
          "result": "心影可增大",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "acs",
          "label": "急性冠脉综合征",
          "correct": true,
          "primaryDept": "cardiology"
        },
        {
          "id": "gerd",
          "label": "反流性食管炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "dissection",
          "label": "主动脉夹层",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "pneumo",
          "label": "气胸",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "pe",
          "label": "肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "acs",
      "correctDrugIds": [
        "aspirin",
        "clopidogrel",
        "nitroglycerin"
      ],
      "decoyDrugIds": [
        "clonazepam",
        "warfarin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy"
      ],
      "handoffTip": "抗血小板与介入评估。",
      "deteriorationStep": -14,
      "deteriorationInterval": 30,
      "baseCaseId": "card_acs_01",
      "canBecomeCritical": true,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚，工人；本人陈述",
        "chiefComplaintFormal": "胸骨后压榨性疼痛伴冷汗 1 小时",
        "presentIllness": "活动后突发胸骨后压榨样痛，向左臂放射，持续超过 20 分钟，伴大汗、濒死感。含硝酸甘油片 1 片症状缓解不明显。急诊就诊。",
        "pastHistory": "高血压 10 年；吸烟史；否认糖尿病确诊",
        "allergyHistory": "否认",
        "personalHistory": "吸烟 30 年，20 支/日；偶饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "父亲有心肌梗死史",
        "physicalExam": "急性病容，出汗；双肺可闻及少许湿啰音；心率快，心律齐",
        "specialtyExam": "心血管：心音可，无病理性杂音（简化）",
        "auxExamsOnArrival": "「心电图可见缺血改变；肌钙蛋白待回报」",
        "preArrivalImpression": "胸痛待查（心源性？）",
        "arrivalPlanNote": "心电监护、吸氧、抗血小板评估，联系心内科进一步处理",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "card_angina_01",
      "department": "cardiology",
      "title": "劳力性胸痛",
      "sex": "male",
      "ageRange": [
        55,
        70
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "劳力性胸痛",
      "initialComplexity": -35,
      "initialFace": "F3",
      "chiefComplaint": "「走路爬楼胸口像被揪住，停一停就好。」",
      "medicalRecord": "男，约 55–70 岁。劳力诱发胸骨后闷痛，休息缓解；高血压史。",
      "patientStatement": "「一着急上楼梯就闷，含药有时能好点。」",
      "physicalExam": "T 36.5℃ P 78 次/分 R 18 次/分 BP 148/88 mmHg。心界不大，双肺清。",
      "faceProgression": [
        "F3",
        "F2",
        "F3"
      ],
      "complexityProgression": [
        -35,
        -30,
        -38
      ],
      "labelProgression": [
        "劳力性胸痛",
        "稳定性心绞痛",
        "心绞痛"
      ],
      "exams": [
        {
          "id": "ecg",
          "result": "可有 ST-T 改变或大致正常",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "ctn",
          "result": "阴性",
          "displayName": "肌钙蛋白（cTn）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "可升高",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "lip",
          "result": "血脂异常可有",
          "displayName": "血脂面板（血脂）",
          "timeCost": 20
        },
        {
          "id": "cxr",
          "result": "心影可大致正常",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "stable_angina",
          "label": "稳定性心绞痛",
          "correct": true,
          "primaryDept": "cardiology"
        },
        {
          "id": "gerd",
          "label": "胃食管反流",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "anxiety_chest",
          "label": "焦虑相关胸闷",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "pe",
          "label": "肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "ua_acs",
          "label": "急性冠脉综合征",
          "correct": false,
          "primaryDept": "cardiology"
        }
      ],
      "correctDiagnosisId": "stable_angina",
      "correctDrugIds": [
        "nitroglycerin",
        "aspirin",
        "atorvastatin"
      ],
      "decoyDrugIds": [
        "ibuprofen",
        "omeprazole"
      ],
      "correctDeviceIds": [
        "ecg_machine",
        "monitor_multi"
      ],
      "handoffTip": "先排急性冠脉综合征红旗；抗血小板与调脂。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "card_angina_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "阵发性前胸部压迫样疼痛 20 天",
        "presentIllness": "20 天来劳累、饱餐或情绪激动时出现前胸压迫紧缩感，持续约 3–15 分钟，休息可缓解。近 5 天发作更频。无持续超过 20 分钟静息痛。",
        "pastHistory": "高脂血症；既往「胃病」多年未发",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "吸烟约 20 年；偶饮酒；经商",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "父亲高血压，死于脑血管意外",
        "physicalExam": "T 36.7℃ P 80 次/分 R 16 次/分 BP 138/88 mmHg。心肺听诊大致正常，双下肢不肿。",
        "specialtyExam": "心血管：无心包摩擦音",
        "auxExamsOnArrival": "心电图大致正常；血常规正常",
        "preArrivalImpression": "胸痛待查（心绞痛？反流？）",
        "arrivalPlanNote": "建议完善心电图评估与危险因素管理；调脂与抗血小板评估【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自公开标准化病人「心血管病例标准化病人——冠状动脉粥样硬化性心脏病(心绞痛型)」（重庆医科大学），已去标识"
      },
      "sourceNote": "改编自公开标准化病人「心血管病例标准化病人——冠状动脉粥样硬化性心脏病(心绞痛型)」（重庆医科大学），已去标识"
    },
    {
      "id": "card_chf_01",
      "department": "cardiology",
      "title": "夜间阵发性呼吸困难",
      "sex": "male",
      "ageRange": [
        60,
        75
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "呼吸困难",
      "initialComplexity": -80,
      "initialFace": "F6",
      "chiefComplaint": "「半夜喘不上气，要坐起来才好点。」",
      "medicalRecord": "陈旧心梗、血压偏高。",
      "patientStatement": "「咳粉红泡沫痰，吓死了。」",
      "physicalExam": "端坐位，口唇发绀，双肺湿啰音，心率快。",
      "faceProgression": [
        "F6",
        "F7",
        "F9"
      ],
      "complexityProgression": [
        -80,
        -88,
        -60
      ],
      "labelProgression": [
        "呼吸困难",
        "急性左心衰",
        "心衰缓解"
      ],
      "exams": [
        {
          "id": "ecg",
          "result": "缺血改变",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "bnp",
          "result": "BNP 升高",
          "displayName": "脑钠肽（BNP）",
          "timeCost": 20
        },
        {
          "id": "cxr",
          "result": "肺水肿表现",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "chf",
          "label": "急性左心衰竭",
          "correct": true,
          "primaryDept": "cardiology"
        },
        {
          "id": "asthma",
          "label": "哮喘急性发作",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "pna",
          "label": "肺炎",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "pe",
          "label": "肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "copd",
          "label": "COPD 急性加重",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "chf",
      "correctDrugIds": [
        "furosemide_iv",
        "nitroglycerin_iv"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "metformin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy"
      ],
      "handoffTip": "利尿、扩血管、监护。",
      "deteriorationStep": -12,
      "deteriorationInterval": 40,
      "baseCaseId": "card_chf_01",
      "canBecomeCritical": true,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚；本人及家属",
        "chiefComplaintFormal": "阵发性夜间呼吸困难、端坐呼吸 1 夜",
        "presentIllness": "陈旧性心肌梗死史。昨夜突发憋醒，需坐起，咳粉红色泡沫痰，急诊就诊。",
        "pastHistory": "陈旧心梗；高血压；慢性心功能不全随访",
        "allergyHistory": "否认",
        "personalHistory": "已戒烟",
        "maritalObstetricHistory": "已婚",
        "familyHistory": "否认猝死家族史",
        "physicalExam": "端坐位，口唇发绀；双肺满布湿啰音；心率快，可奔马律",
        "specialtyExam": "同上重点心肺",
        "auxExamsOnArrival": "「胸片肺水肿表现；BNP 升高」",
        "preArrivalImpression": "呼吸困难待查（心衰？哮喘？）",
        "arrivalPlanNote": "坐位吸氧、心电监护、利尿评估",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "card_htn_01",
      "department": "cardiology",
      "title": "血压升高头痛",
      "sex": "male",
      "ageRange": [
        50,
        70
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "血压升高头痛",
      "initialComplexity": -30,
      "initialFace": "F2",
      "chiefComplaint": "「头胀，测血压很高。」",
      "medicalRecord": "男，高血压多年控制不佳，可有糖尿病等危险因素。",
      "patientStatement": "「药吃吃停停，今天头嗡嗡的。」",
      "physicalExam": "T 36.6℃ P 86 次/分 R 18 次/分 BP 180/110 mmHg。神清，神经系统粗测阴性。",
      "faceProgression": [
        "F2",
        "F3",
        "F2"
      ],
      "complexityProgression": [
        -30,
        -36,
        -28
      ],
      "labelProgression": [
        "血压升高头痛",
        "高血压病极高危",
        "高血压"
      ],
      "exams": [
        {
          "id": "bp",
          "result": "显著升高",
          "displayName": "血压测量（BP）",
          "timeCost": 5
        },
        {
          "id": "ecg",
          "result": "可有左室高电压",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "renal",
          "result": "可轻度异常",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "可升高",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cmp",
          "result": "注意钾",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "htn_vh",
          "label": "高血压病（极高危）",
          "correct": true,
          "primaryDept": "cardiology"
        },
        {
          "id": "htn_emergency",
          "label": "高血压急症",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "migraine",
          "label": "偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "anxiety",
          "label": "焦虑发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "secondary_htn",
          "label": "继发性高血压待排",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "htn_vh",
      "correctDrugIds": [
        "amlodipine",
        "valsartan"
      ],
      "decoyDrugIds": [
        "nifedipine",
        "mannitol_iv"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "评估靶器官损害；口腔速溶硝苯地平等用法需审核。",
      "deteriorationStep": -5,
      "deteriorationInterval": 60,
      "baseCaseId": "card_htn_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "间断头晕头痛 6 年，加重 3 天",
        "presentIllness": "6 年前发现血压升高，间断服药，血压控制差。近 3 天头晕头痛加重，测得血压显著升高。无胸痛、无神经功能缺损。",
        "pastHistory": "高血压多年；否认冠心病糖尿病",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "吸烟 20 年；财会工作",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "父亲高血压脑出血去世",
        "physicalExam": "T 36.7℃ P 80 次/分 R 18 次/分 BP 182/110 mmHg。神清，心肺腹无急性危重体征，双下肢不肿。",
        "specialtyExam": "心血管：A2>P2 可闻及",
        "auxExamsOnArrival": "血常规、尿常规大致正常",
        "preArrivalImpression": "高血压待查，头痛原因？",
        "arrivalPlanNote": "重复测血压，评估靶器官，启动降压方案【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自公开标准化病人「高血压病例标准化病人」（重庆医科大学），已去标识"
      },
      "sourceNote": "改编自公开标准化病人「高血压病例标准化病人」（重庆医科大学），已去标识"
    },
    {
      "id": "card_stemi_shock_01",
      "department": "cardiology",
      "title": "胸痛大汗低血压",
      "sex": "male",
      "ageRange": [
        40,
        65
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "胸痛大汗低血压",
      "initialComplexity": -96,
      "initialFace": "F7",
      "chiefComplaint": "「胸口像压石头，出冷汗，站不住。」",
      "medicalRecord": "突发持续胸痛伴大汗，到院血压显著偏低，心电图广泛导联 ST 抬高，Killip IV 级心源性休克表现。",
      "patientStatement": "「疼得不行，冷汗一直冒。」",
      "physicalExam": "T 36.8℃ P 110 次/分 R 24 次/分 BP 70/45 mmHg。神清萎靡，大汗，双肺可闻湿啰音，心音低。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -96,
        -88,
        -55
      ],
      "labelProgression": [
        "胸痛大汗低血压",
        "STEMI合并心源性休克",
        "心梗后"
      ],
      "exams": [
        {
          "id": "ecg",
          "result": "广泛前壁 ST 段显著抬高",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "ctn",
          "result": "肌钙蛋白升高",
          "displayName": "肌钙蛋白（cTn）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "大致可",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "注意电解质",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "cxr",
          "result": "可有肺淤血",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "bnp",
          "result": "可升高",
          "displayName": "脑钠肽（BNP）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "stemi_shock",
          "label": "急性 ST 段抬高型心肌梗死合并心源性休克",
          "correct": true,
          "primaryDept": "cardiology"
        },
        {
          "id": "aortic_dissection",
          "label": "主动脉夹层",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "pe_massive",
          "label": "大面积肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "pericardial_tamp",
          "label": "心脏压塞",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "unstable_angina",
          "label": "不稳定心绞痛",
          "correct": false,
          "primaryDept": "cardiology"
        }
      ],
      "correctDiagnosisId": "stemi_shock",
      "correctDrugIds": [
        "aspirin",
        "ticagrelor",
        "norepi_iv",
        "heparin"
      ],
      "decoyDrugIds": [
        "nifedipine",
        "metformin",
        "ibuprofen"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "defib",
        "oxygen_therapy",
        "syringe_pump"
      ],
      "handoffTip": "双抗+抗凝、循环支持；尽快再灌注。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "card_stemi_shock_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人及同事陈述",
        "chiefComplaintFormal": "突发胸痛伴大汗、低血压 2 小时",
        "presentIllness": "工作时突发心前区压榨样痛，向肩背部放射，大汗，持续不缓解。到院血压显著偏低。",
        "pastHistory": "可有高血压/高脂血症（教学）；吸烟史可有",
        "allergyHistory": "否认",
        "personalHistory": "吸烟史可有；否认毒品",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "可有冠心病家族史",
        "physicalExam": "低血压、心动过速、大汗、肺湿啰音",
        "specialtyExam": "心内：Killip 分级 IV；心电图 ST 抬高",
        "auxExamsOnArrival": "急诊心电图示 ST 段抬高（教学）",
        "preArrivalImpression": "急性胸痛综合征，休克待查",
        "arrivalPlanNote": "监护除颤准备、抗血小板抗凝、升压、启动再灌注路径",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自壹生公开 STEMI+心源性休克病例，已去标识"
      },
      "sourceNote": "改编自壹生公开 STEMI+心源性休克病例，已去标识"
    },
    {
      "id": "card_vt_unstable_01",
      "department": "cardiology",
      "title": "黑矇心悸低血压宽QRS",
      "sex": "male",
      "ageRange": [
        50,
        80
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "黑矇心悸低血压宽QRS",
      "initialComplexity": -93,
      "initialFace": "F7",
      "chiefComplaint": "「心跳乱得不行，眼前发黑，差点晕倒。」",
      "medicalRecord": "突发心悸、黑矇，到院血压低、意识淡漠，心电监护示宽 QRS 心动过速，血流动力学不稳定。",
      "patientStatement": "「心里扑扑跳，要厥过去。」",
      "physicalExam": "神志淡漠；P 180 次/分，R 22 次/分，BP 75/40 mmHg。四肢湿冷。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -93,
        -85,
        -55
      ],
      "labelProgression": [
        "黑矇心悸低血压宽QRS",
        "不稳定性室速",
        "室速控制"
      ],
      "exams": [
        {
          "id": "ecg",
          "result": "宽 QRS 心动过速",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "ctn",
          "result": "可升高",
          "displayName": "肌钙蛋白（cTn）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "注意低钾低镁",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "可无特殊",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "unstable_vt",
          "label": "不稳定性室性心动过速",
          "correct": true,
          "primaryDept": "cardiology"
        },
        {
          "id": "svt_aberrancy",
          "label": "室上速伴差传",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "sinus_tachy",
          "label": "窦性心动过速",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "anxiety_attack",
          "label": "惊恐发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "seizure",
          "label": "癫痫发作",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "unstable_vt",
      "correctDrugIds": [
        "amiodarone",
        "mag_sulfate",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "metoprolol",
        "digoxin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "defib",
        "oxygen_therapy"
      ],
      "handoffTip": "血流动力学不稳优先电复律；纠电解质；寻找缺血诱因。",
      "deteriorationStep": -14,
      "deteriorationInterval": 30,
      "baseCaseId": "card_vt_unstable_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人及家属陈述",
        "chiefComplaintFormal": "心悸黑矇伴低血压 1 小时",
        "presentIllness": "突发心悸、眼前发黑，到院血压显著下降，监护见宽 QRS 心动过速。",
        "pastHistory": "可有陈旧心梗/心衰史（教学）",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认猝死家族史（教学）",
        "physicalExam": "低血压、意识淡漠、宽 QRS 心动过速",
        "specialtyExam": "心内：不稳定心律失常",
        "auxExamsOnArrival": "床旁监护/心电图示宽 QRS 心动过速",
        "preArrivalImpression": "心律失常伴休克待查",
        "arrivalPlanNote": "除颤仪床旁、氧疗、抗心律失常与复律评估",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "card_afib_01",
      "department": "cardiology",
      "title": "反复心悸心律不齐",
      "sex": "male",
      "ageRange": [
        58,
        74
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "心悸脉律不齐",
      "initialComplexity": -34,
      "initialFace": "F3",
      "chiefComplaint": "「心跳乱蹦，快慢不一，走两步就胸闷。」",
      "medicalRecord": "高血压 8 年，糖尿病 4 年；近半年反复心悸胸闷，脉搏摸着时快时慢、强弱不等，无晕厥及胸痛。",
      "patientStatement": "「心口老像揣了只兔子乱跳，手腕脉搏漏跳好几下。」",
      "physicalExam": "T 36.5℃ P 106 次/分（心率 118 次/分） R 18 次/分 BP 136/82 mmHg。心律绝对不齐，第一心音强弱不等，脉搏短绌，双肺清。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -34,
        -22,
        -46
      ],
      "labelProgression": [
        "心悸脉律不齐",
        "持续性心房颤动",
        "快室率房颤"
      ],
      "exams": [
        {
          "id": "ecg",
          "result": "P 波消失代之以 f 波，R-R 间期绝对不齐，心室率 118 次/分",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "tsh",
          "result": "TSH 正常（排除甲亢继发房颤）",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "Scr 82 μmol/L（肾功能允许使用 NOAC）",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "bnp",
          "result": "BNP 轻度升高 190 pg/mL",
          "displayName": "脑钠肽（BNP）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "afib",
          "label": "持续性心房颤动",
          "correct": true,
          "primaryDept": "cardiology"
        },
        {
          "id": "psvt",
          "label": "阵发性室上性心动过速",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "hyperthyroid_card",
          "label": "甲状腺功能亢进症",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "panic_palp",
          "label": "惊恐障碍",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "stemi_af",
          "label": "急性心肌梗死",
          "correct": false,
          "primaryDept": "cardiology"
        }
      ],
      "correctDiagnosisId": "afib",
      "correctDrugIds": [
        "metoprolol",
        "rivaroxaban"
      ],
      "decoyDrugIds": [
        "atropine_iv",
        "ibuprofen"
      ],
      "correctDeviceIds": [
        "ecg_machine"
      ],
      "handoffTip": "房颤遵循 ABC 路径：高 CHA2DS2-VASc 评分规范抗凝（如利伐沙班）+ β 阻滞剂控室率。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "card_afib_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复心悸、胸闷半年，加重 1 周",
        "presentIllness": "半年前起无明显诱因反复出现心悸伴轻度活动后胸闷，自扪脉搏节律紊乱。近 1 周心悸持续不缓解，无胸痛大汗、无黑矇晕厥。",
        "pastHistory": "高血压 8 年；2 型糖尿病 4 年（CHA2DS2-VASc 评分 ≥ 3 分）",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "戒烟 5 年，偶饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "父亲有脑卒中史",
        "physicalExam": "T 36.5℃ 心率 118 次/分 脉率 106 次/分 BP 136/82 mmHg。心律绝对不齐，S1 强弱不等，双肺无啰音，双下肢无水肿。",
        "specialtyExam": "心血管：典型房颤三联征（心律绝对不齐、第一心音强弱不等、脉搏短绌）",
        "auxExamsOnArrival": "ECG 示心房颤动伴快心室率；甲功、肾功大致正常",
        "preArrivalImpression": "持续性心房颤动（卒中高危）",
        "arrivalPlanNote": "按房颤 ABC 路径管理：启动利伐沙班抗凝预防卒中，予美托洛尔控制静息心室率，择期超声心动图评估【审】",
        "recordSignedBy": "心内科门诊医师（系统）",
        "sourceNote": "改编自《中国心房颤动诊断和治疗指南》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《中国心房颤动诊断和治疗指南》公开临床教学病例，已去标识"
    },
    {
      "id": "card_psvt_01",
      "department": "cardiology",
      "title": "突发突止心悸胸闷",
      "sex": "female",
      "ageRange": [
        24,
        42
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "突发极速心悸",
      "initialComplexity": -42,
      "initialFace": "F4",
      "chiefComplaint": "「刚刚心跳突然飙到快两百，像打鼓一样，以前也能自己突然停掉。」",
      "medicalRecord": "年轻女性，3 年来多次突发突止心悸，既往数分钟可自停；本次持续 40 分钟未止来诊，血压平稳、神清。",
      "patientStatement": "「突然就跳得飞快，胸口憋得慌，但没有眼前发黑。」",
      "physicalExam": "T 36.4℃ P 182 次/分 R 20 次/分 BP 114/72 mmHg。神清，心率 182 次/分、律绝对规整，双肺清，末梢暖。",
      "faceProgression": [
        "F4",
        "F2",
        "F5"
      ],
      "complexityProgression": [
        -42,
        -20,
        -56
      ],
      "labelProgression": [
        "突发极速心悸",
        "室上速转复",
        "快室率持续"
      ],
      "exams": [
        {
          "id": "ecg",
          "result": "窄 QRS 波规则心动过速，心室率 182 次/分，未见明确窦性 P 波",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "cmp",
          "result": "血钾 4.0 mmol/L，电解质正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "ctn",
          "result": "肌钙蛋白阴性",
          "displayName": "肌钙蛋白（cTn）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "psvt",
          "label": "阵发性室上性心动过速（PSVT）",
          "correct": true,
          "primaryDept": "cardiology"
        },
        {
          "id": "afib_fast",
          "label": "快室率心房颤动",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "vt_wide",
          "label": "室性心动过速",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "sinus_tach_anx",
          "label": "焦虑致窦性心动过速",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "pe_tach",
          "label": "急性肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "psvt",
      "correctDrugIds": [
        "verapamil"
      ],
      "decoyDrugIds": [
        "atropine_iv",
        "dopamine_iv"
      ],
      "correctDeviceIds": [
        "ecg_machine",
        "monitor_multi"
      ],
      "handoffTip": "血流动力学稳定的窄 QRS 室上速可行 Valsalva 动作或维拉帕米/普罗帕酮复律，后续建议射频消融根治。",
      "deteriorationStep": -9,
      "deteriorationInterval": 50,
      "baseCaseId": "card_psvt_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复突发突止心悸 3 年，再发 40 分钟",
        "presentIllness": "3 年来劳累或弯腰后偶发突发突止心悸，以往持续数分钟可自行终止。40 分钟前再发心悸伴轻度胸闷，心率极快但律齐，无晕厥、无胸痛。",
        "pastHistory": "否认结构性心脏病及预激综合征病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，偶饮咖啡",
        "maritalObstetricHistory": "未婚；月经规则",
        "familyHistory": "否认猝死家族史",
        "physicalExam": "T 36.4℃ P 182 次/分 R 20 次/分 BP 114/72 mmHg。神清，心律规整 182 次/分，无杂音。",
        "specialtyExam": "心血管：窄 QRS 规则心动过速，血压稳定，无休克表现",
        "auxExamsOnArrival": "ECG 示阵发性室上性心动过速（182 次/分，窄 QRS）；血钾正常",
        "preArrivalImpression": "阵发性室上性心动过速（血流动力学稳定）",
        "arrivalPlanNote": "心电监护下行改良 Valsalva 动作或予维拉帕米复律，复律后复查心电图并告知射频消融根治指征【审】",
        "recordSignedBy": "急诊/心内科医师（系统）",
        "sourceNote": "改编自中华医学会《室上性心动过速诊断和治疗指南》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自中华医学会《室上性心动过速诊断和治疗指南》公开临床教学病例，已去标识"
    }
  ],
  "neurology": [
    {
      "id": "neuro_meningitis_01",
      "department": "neurology",
      "title": "发热头痛颈强",
      "sex": "female",
      "ageRange": [
        18,
        45
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "中枢感染",
      "initialComplexity": -78,
      "initialFace": "F6",
      "chiefComplaint": "「头要裂了，脖子转不动，还发烧。」",
      "medicalRecord": "青壮年。急性发热、剧烈头痛、畏光。",
      "patientStatement": "「光都刺眼，一碰脖子就疼。」",
      "physicalExam": "颈抵抗阳性；克氏征可阳性；神志可淡漠。",
      "faceProgression": [
        "F6",
        "F7",
        "F5"
      ],
      "complexityProgression": [
        -78,
        -86,
        -55
      ],
      "labelProgression": [
        "中枢感染",
        "脑膜炎",
        "脑膜炎改善"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "head_ct",
          "result": "未见占位",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "cmp",
          "result": "注意钠",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "cns",
          "label": "中枢神经系统感染（脑膜炎倾向）",
          "correct": true,
          "primaryDept": "neurology"
        },
        {
          "id": "migraine",
          "label": "偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "sah",
          "label": "蛛网膜下腔出血",
          "correct": false,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "uri",
          "label": "上呼吸道感染",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "cvst",
          "label": "颅内静脉窦血栓",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "cns",
      "correctDrugIds": [
        "ceftriaxone",
        "meropenem"
      ],
      "decoyDrugIds": [
        "aspirin",
        "clonazepam"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy"
      ],
      "handoffTip": "腰穿评估，抗感染。",
      "deteriorationStep": -12,
      "deteriorationInterval": 40,
      "baseCaseId": "neuro_meningitis_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "发热伴剧烈头痛、颈项强直 1–2 天",
        "presentIllness": "急性起病，发热后头痛加重，出现畏光与颈部活动受限，可有呕吐。",
        "pastHistory": "平素体健；起病前 1 周有上呼吸道感染症状（流涕、咽痛），已基本缓解。",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：初潮约 13 岁，周期 28–30 天，经期 4–5 天，量中，无痛经加重；末次月经约 2 周前（教学设定）",
        "familyHistory": "无特殊",
        "physicalExam": "体温升高；颈抵抗阳性；克氏征可阳性；神志可淡漠。",
        "specialtyExam": "神经系统专科：颅神经、肌力、病理征见查体。",
        "auxExamsOnArrival": "暂缺或仅血常规",
        "preArrivalImpression": "发热头痛待查，中枢感染？蛛网膜下腔出血？",
        "arrivalPlanNote": "生命体征监护，完善影像与感染指标，评估腰穿指征",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "neuro_migraine_01",
      "department": "neurology",
      "title": "搏动性头痛",
      "sex": "female",
      "ageRange": [
        25,
        40
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "搏动性头痛",
      "initialComplexity": -22,
      "initialFace": "F2",
      "chiefComplaint": "「偏一边跳着疼，怕光，想吐。」",
      "medicalRecord": "女，发作性偏侧搏动性头痛，伴畏光恶心；无颈强、无突发炸裂样。",
      "patientStatement": "「一闻到油烟就想吐，得躲黑屋子。」",
      "physicalExam": "T 36.5℃ P 76 次/分 R 16 次/分 BP 118/70 mmHg。颈软，神经系统无局灶定位。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -22,
        -18,
        -25
      ],
      "labelProgression": [
        "搏动性头痛",
        "偏头痛",
        "头痛"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "head_ct",
          "result": "未见出血",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "bp",
          "result": "大致正常",
          "displayName": "血压测量（BP）",
          "timeCost": 5
        }
      ],
      "diagnosisOptions": [
        {
          "id": "migraine",
          "label": "偏头痛",
          "correct": true,
          "primaryDept": "neurology"
        },
        {
          "id": "tth",
          "label": "紧张型头痛",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "sah",
          "label": "蛛网膜下腔出血",
          "correct": false,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "htn_enceph",
          "label": "高血压脑病",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "sinusitis",
          "label": "急性鼻窦炎",
          "correct": false,
          "primaryDept": "ent"
        }
      ],
      "correctDiagnosisId": "migraine",
      "correctDrugIds": [
        "ibuprofen"
      ],
      "decoyDrugIds": [
        "mannitol_iv"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "先排除继发性头痛红旗；止痛对症。",
      "deteriorationStep": -4,
      "deteriorationInterval": 60,
      "baseCaseId": "neuro_migraine_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复单侧搏动性头痛 8 年",
        "presentIllness": "8 年来反复单侧额顶部搏动性头痛，多数在右侧，劳累或情绪紧张时出现，伴恶心，每次持续半天至 1 天，可自然缓解，约每月 1–2 次。间歇期无不适。无发热、无颈强、无局灶神经功能缺损。",
        "pastHistory": "否认高血压；有类似头痛史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无吸烟；偶饮咖啡",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "母亲有类似头痛史",
        "physicalExam": "T 36.5℃ P 76 次/分 R 16 次/分 BP 118/70 mmHg。神清，颈软，神经系统查体无明显定位体征。",
        "specialtyExam": "神经：四肢肌力正常，病理征阴性",
        "auxExamsOnArrival": "无急诊阳性结果",
        "preArrivalImpression": "头痛待查",
        "arrivalPlanNote": "评估继发性头痛红旗征；对症处理",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自《神经病学》教学病例「病例2」（天山医学院公开页），已去标识"
      },
      "sourceNote": "改编自《神经病学》教学病例「病例2」（天山医学院公开页），已去标识"
    },
    {
      "id": "neuro_seizure_01",
      "department": "neurology",
      "title": "抽搐后意识恢复",
      "sex": "male",
      "ageRange": [
        20,
        40
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "抽搐后意识恢复",
      "initialComplexity": -55,
      "initialFace": "F4",
      "chiefComplaint": "「刚抽完，脑子还懵。」",
      "medicalRecord": "青壮年。目击全身强直阵挛后嗜睡；无持续状态。",
      "patientStatement": "「醒来发现自己在地上，舌头破了。」",
      "physicalExam": "T 36.8℃ P 98 次/分 R 20 次/分 BP 132/80 mmHg。发作后朦胧，舌咬伤可有，颈软。",
      "faceProgression": [
        "F4",
        "F3",
        "F3"
      ],
      "complexityProgression": [
        -55,
        -48,
        -40
      ],
      "labelProgression": [
        "抽搐后意识恢复",
        "癫痫发作后状态",
        "发作后"
      ],
      "exams": [
        {
          "id": "glu",
          "result": "排除低血糖",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cmp",
          "result": "注意钠钙",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "head_ct",
          "result": "未见急性出血",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "eeg",
          "result": "可异常",
          "displayName": "脑电图（EEG）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "seizure",
          "label": "癫痫发作后状态",
          "correct": true,
          "primaryDept": "neurology"
        },
        {
          "id": "syncope",
          "label": "心源性晕厥",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "pseudos",
          "label": "心因性非癫痫发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "hypoglycemia",
          "label": "低血糖昏迷",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "meningitis",
          "label": "中枢感染",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "seizure",
      "correctDrugIds": [
        "valproate"
      ],
      "decoyDrugIds": [
        "haloperidol",
        "morphine_inj"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy"
      ],
      "handoffTip": "保护气道；查可逆病因；抗癫痫药物。",
      "deteriorationStep": -10,
      "deteriorationInterval": 50,
      "baseCaseId": "neuro_seizure_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "突发四肢抽搐伴意识丧失 1 次",
        "presentIllness": "今日突发四肢强直阵挛抽搐约 2 分钟，伴口吐白沫，发作后嗜睡。既往可有未正规治疗癫痫史（教学）。",
        "pastHistory": "可疑癫痫史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无吸烟",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认家族癫痫",
        "physicalExam": "T 36.8℃ P 96 次/分 R 18 次/分 BP 130/80 mmHg。嗜睡可唤醒，颈软，四肢可动，无明确偏瘫。",
        "specialtyExam": "神经：病理征可阴性",
        "auxExamsOnArrival": "指尖血糖正常；头颅 CT 待完善",
        "preArrivalImpression": "抽搐待查",
        "arrivalPlanNote": "监测生命体征，完善头颅影像与电解质；评估抗癫痫【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "neuro_status_01",
      "department": "neurology",
      "title": "持续抽搐意识不清",
      "sex": "female",
      "ageRange": [
        20,
        50
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "持续抽搐意识不清",
      "initialComplexity": -95,
      "initialFace": "F7",
      "chiefComplaint": "家属：「一直抽，叫不醒，嘴咬破了。」",
      "medicalRecord": "突发全面强直阵挛发作，抽搐间期意识不恢复，持续超过数分钟至十余分钟，到院仍间断抽动。",
      "patientStatement": "（无法配合）",
      "physicalExam": "意识不清；牙关紧闭；四肢强直阵挛可间断出现；SpO2 下降倾向；瞳孔对光可存在。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -95,
        -85,
        -50
      ],
      "labelProgression": [
        "持续抽搐意识不清",
        "癫痫持续状态",
        "持续状态缓解"
      ],
      "exams": [
        {
          "id": "glu",
          "result": "排除低血糖",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cmp",
          "result": "注意钠钙等",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "可有白细胞应激升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "head_ct",
          "result": "排除颅内出血占位",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "eeg",
          "result": "发作期放电",
          "displayName": "脑电图（EEG）",
          "timeCost": 30
        },
        {
          "id": "abg",
          "result": "可有呼吸性酸中毒/低氧",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "status_epilepticus",
          "label": "癫痫持续状态",
          "correct": true,
          "primaryDept": "neurology"
        },
        {
          "id": "psychogenic",
          "label": "心因性非癫痫发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "syncope_conv",
          "label": "晕厥继发抽动",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "meningitis",
          "label": "中枢神经系统感染",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "hypoglycemia",
          "label": "低血糖昏迷",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "status_epilepticus",
      "correctDrugIds": [
        "diazepam_iv",
        "levetiracetam",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "haloperidol",
        "morphine_inj",
        "aspirin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "suction",
        "laryngoscope"
      ],
      "handoffTip": "立即苯二氮䓬终止发作；吸氧吸痰气道保护；查血糖。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "neuro_status_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由家属陈述",
        "chiefComplaintFormal": "反复抽搐伴意识不清 30 分钟",
        "presentIllness": "突发倒地抽搐，牙关紧闭，抽后意识不恢复，发作频繁。可有自行停用抗癫痫药诱因（教学）。",
        "pastHistory": "癫痫病史可有；近期可有停药（教学）",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：大致规律（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "意识不清，间断强直阵挛，低氧倾向",
        "specialtyExam": "神经：发作表现与气道评估",
        "auxExamsOnArrival": "指尖血糖已查（教学）；头颅 CT 待完善",
        "preArrivalImpression": "抽搐待查（癫痫持续状态？）",
        "arrivalPlanNote": "终止发作、气道、监护、完善代谢与影像",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自天山医学院癫痫持续状态教学案例，已去标识"
      },
      "sourceNote": "改编自天山医学院癫痫持续状态教学案例，已去标识"
    },
    {
      "id": "neuro_stroke_01",
      "department": "neurology",
      "title": "口角歪斜肢体力弱",
      "sex": "male",
      "ageRange": [
        60,
        82
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "卒中待查",
      "initialComplexity": -58,
      "initialFace": "F4",
      "chiefComplaint": "「嘴歪了，左边手脚没劲。」",
      "medicalRecord": "男，70 岁。高血压、冠心病史。晨起口角歪斜、左侧肢体力弱。",
      "patientStatement": "「昨天看电视时有点嘴麻，没当回事，今早腿拖着走不了。」",
      "physicalExam": "左侧鼻唇沟浅，伸舌偏左；左上肢肌力约 4 级。",
      "faceProgression": [
        "F4",
        "F5",
        "F3"
      ],
      "complexityProgression": [
        -58,
        -66,
        -44
      ],
      "labelProgression": [
        "卒中待查",
        "急性脑梗死",
        "脑梗死恢复"
      ],
      "exams": [
        {
          "id": "head_ct",
          "result": "未见明显出血",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "ecg",
          "result": "陈旧改变",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "stroke",
          "label": "急性脑梗死（缺血性卒中）",
          "correct": true,
          "primaryDept": "neurology"
        },
        {
          "id": "ich",
          "label": "脑出血",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "bell",
          "label": "贝尔面瘫",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "hypogly",
          "label": "低血糖偏瘫",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "todd",
          "label": "Todd 麻痹",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "stroke",
      "correctDrugIds": [
        "aspirin",
        "atorvastatin"
      ],
      "decoyDrugIds": [
        "clonazepam",
        "morphine_inj"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy"
      ],
      "handoffTip": "排出血后抗血小板与危险因素管理。",
      "deteriorationStep": -10,
      "deteriorationInterval": 50,
      "baseCaseId": "neuro_stroke_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "口角歪斜伴左侧肢体乏力 1 天余",
        "presentIllness": "起病较急，先有口角歪斜与轻度力弱，一夜后加重，行走拖沓。无明显头痛呕吐抽搐。",
        "pastHistory": "高血压、冠心病多年，平素服用抗血小板及降压药，血压监测不规律。",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "吸烟 20 年，约 10 支/日；偶饮酒；否认疫区旅居。",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认明确卒中家族聚集史",
        "physicalExam": "神清；左侧鼻唇沟浅，伸舌偏左；左上肢肌力约 4 级；左侧病理征可疑阳性。NIHSS 轻–中度（游戏简化）。",
        "specialtyExam": "脑神经与肢体肌力、病理征、NIHSS 简化记录",
        "auxExamsOnArrival": "急诊头颅 CT 未见明显出血高密度（示例）",
        "preArrivalImpression": "急性脑血管病待查（缺血？出血？）",
        "arrivalPlanNote": "完善神经功能评估与必要影像，排除出血后进一步诊治",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《一例急性脑梗死的分析》，URL：https://bingli.iiyi.com/show/59167-1.html。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《一例急性脑梗死的分析》，URL：https://bingli.iiyi.com/show/59167-1.html。已去标识，虚构教学用途。"
    },
    {
      "id": "neuro_tia_01",
      "department": "neurology",
      "title": "一过性偏瘫言语不清",
      "sex": "male",
      "ageRange": [
        58,
        72
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "一过性偏瘫",
      "initialComplexity": -58,
      "initialFace": "F5",
      "chiefComplaint": "「这三天右手突然没劲、说话大舌头三次了，每次十几分钟又全好了。」",
      "medicalRecord": "高血压 10 年、糖尿病 5 年、长期吸烟；近 3 日反复发作右侧肢体无力伴言语不清，每次 15–20 分钟完全恢复，目前查体无残余缺损。",
      "patientStatement": "「筷子啪一下就掉了，说话含糊，可等赶来医院又跟没事人一样。」",
      "physicalExam": "T 36.6℃ P 78 次/分 R 17 次/分 BP 148/86 mmHg。神清语利，四肢肌力 5 级，病理征阴性，ABCD2 评分 ≥ 5 分（高危）。",
      "faceProgression": [
        "F5",
        "F3",
        "F6"
      ],
      "complexityProgression": [
        -58,
        -40,
        -78
      ],
      "labelProgression": [
        "一过性偏瘫",
        "高危 TIA",
        "卒中风险急升"
      ],
      "exams": [
        {
          "id": "head_ct",
          "result": "未见颅内出血及明确急性大面积梗死灶",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "mri",
          "result": "DWI 未见急性弥散受限灶，提示左侧颈内动脉系统缺血风险",
          "displayName": "磁共振成像（MRI）",
          "timeCost": 30
        },
        {
          "id": "ecg",
          "result": "窦性心律，未见房颤",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "glu",
          "result": "空腹血糖 7.8 mmol/L（排除低血糖假卒中）",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "lip",
          "result": "LDL-C 3.9 mmol/L（偏高）",
          "displayName": "血脂面板（血脂）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "tia",
          "label": "短暂性脑缺血发作（高危 TIA）",
          "correct": true,
          "primaryDept": "neurology"
        },
        {
          "id": "focal_seizure",
          "label": "局灶性癫痫发作",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "hypogly_stroke",
          "label": "低血糖脑病",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "migraine_aura",
          "label": "先兆偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "bell_palsy",
          "label": "周围性面神经麻痹",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "tia",
      "correctDrugIds": [
        "aspirin",
        "clopidogrel",
        "atorvastatin"
      ],
      "decoyDrugIds": [
        "rtpa_note",
        "nifedipine"
      ],
      "correctDeviceIds": [
        "monitor_multi"
      ],
      "handoffTip": "高危 TIA 是完全性脑梗死强预警：排出血后启动短期双抗+强化他汀，严密观察防进展为大面积卒中。",
      "deteriorationStep": -12,
      "deteriorationInterval": 45,
      "baseCaseId": "neuro_tia_01",
      "canBecomeCritical": true,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚；病史由本人及家属陈述",
        "chiefComplaintFormal": "发作性右侧肢体无力伴言语含糊 3 天",
        "presentIllness": "3 天内反复发作 3 次突发右上肢持物坠落伴构音不清，每次持续 15–20 分钟后完全缓解，无头痛抽搐及意识丧失。今晨再发后就诊，现神经系统症状已完全消失。",
        "pastHistory": "高血压 10 年；2 型糖尿病 5 年",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "吸烟 30 年，每日 20 支",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认明确遗传病史",
        "physicalExam": "T 36.6℃ P 78 次/分 R 17 次/分 BP 148/86 mmHg。神清语利，双侧瞳孔等大等圆，四肢肌力 5 级，巴氏征阴性。",
        "specialtyExam": "神经内科：发作间期无残余局灶体征，ABCD2 评分属卒中极高危",
        "auxExamsOnArrival": "头颅 CT 排出血，MRI-DWI 阴性，ECG 窦律，LDL-C 升高",
        "preArrivalImpression": "短暂性脑缺血发作（前循环，高危）",
        "arrivalPlanNote": "收治神经内科病房监测；启动阿司匹林联合氯吡格雷短期双抗及阿托伐他汀稳斑，完善颈动脉及脑血管评估，非溶栓指征【审】",
        "recordSignedBy": "神经内科医师（系统）",
        "sourceNote": "改编自《中国缺血性脑卒中和短暂性脑缺血发作二级预防指南》公开教学病例，已去标识"
      },
      "sourceNote": "改编自《中国缺血性脑卒中和短暂性脑缺血发作二级预防指南》公开教学病例，已去标识"
    },
    {
      "id": "neuro_bell_palsy_01",
      "department": "neurology",
      "title": "口角歪斜闭目不全",
      "sex": "female",
      "ageRange": [
        24,
        45
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "周围性面瘫",
      "initialComplexity": -24,
      "initialFace": "F2",
      "chiefComplaint": "「吹了空调睡醒，右眼闭不严，刷牙还漏水，嘴歪到左边了。」",
      "medicalRecord": "受凉劳累后急性起病 2 天，右侧耳后轻痛，右侧不能皱眉、闭目不全、鼓腮漏气，四肢肌力正常、无言语不清。",
      "patientStatement": "「右半边脸像僵住了一样，喝水顺着嘴角往下流，可胳膊腿都有劲。」",
      "physicalExam": "T 36.6℃ P 74 次/分 R 16 次/分 BP 116/72 mmHg。右侧额纹消失，右眼闭目不全（Bell 征阳性），示齿口角偏左，四肢肌力 5 级，病理征阴性，外耳道无疱疹。",
      "faceProgression": [
        "F2",
        "F1",
        "F3"
      ],
      "complexityProgression": [
        -24,
        -14,
        -32
      ],
      "labelProgression": [
        "周围性面瘫",
        "特发性面神经麻痹",
        "面瘫迁延"
      ],
      "exams": [
        {
          "id": "head_ct",
          "result": "颅内未见急性出血或梗死灶（排除中枢性卒中）",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "glu",
          "result": "血糖正常（使用激素前基线评估）",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cbc",
          "result": "白细胞及分类大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "bell_palsy",
          "label": "周围性面神经麻痹（Bell 麻痹）",
          "correct": true,
          "primaryDept": "neurology"
        },
        {
          "id": "central_stroke",
          "label": "急性脑梗死（中枢性面瘫）",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "gbs",
          "label": "吉兰-巴雷综合征",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "ramsay_hunt",
          "label": "亨特综合征（耳带状疱疹）",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "trigeminal_n",
          "label": "三叉神经痛",
          "correct": false,
          "primaryDept": "neurosurgery"
        }
      ],
      "correctDiagnosisId": "bell_palsy",
      "correctDrugIds": [
        "pred_tab",
        "mecobalamin"
      ],
      "decoyDrugIds": [
        "rtpa_note",
        "mannitol_iv"
      ],
      "correctDeviceIds": [],
      "handoffTip": "不能皱眉+闭目不全提示周围性面瘫（区别于中枢性）；急性期 72h 内尽早短程口服激素+营养神经并保护角膜。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "neuro_bell_palsy_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "右侧面部僵硬、口角歪斜伴闭目不全 2 天",
        "presentIllness": "2 天前受凉后晨起发现右眼闭合不全、刷牙漏水，病前曾有右耳后轻痛。无头痛、肢体无力、吞咽呛咳及听力下降。",
        "pastHistory": "体健，否认高血压、糖尿病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "发病前熬夜劳累、空调冷风直吹",
        "maritalObstetricHistory": "已婚",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.6℃ P 74 次/分 BP 116/72 mmHg。右侧额纹消失、不能皱眉，Bell 征（+），右侧鼻唇沟变浅，鼓腮漏气；外耳道未见疱疹；四肢肌力 5 级，病理征（-）。",
        "specialtyExam": "神经内科：典型下运动神经元性（周围性）面神经麻痹表现",
        "auxExamsOnArrival": "头颅 CT 未见卒中病灶；血糖、血常规正常",
        "preArrivalImpression": "特发性面神经麻痹（Bell 麻痹）",
        "arrivalPlanNote": "急性期予醋酸泼尼松短程口服抗炎消肿，联合甲钴胺营养神经，嘱眼膏保护角膜防暴露性角膜炎【审】",
        "recordSignedBy": "神经内科门诊医师（系统）",
        "sourceNote": "改编自《中国特发性面神经麻痹诊治指南》经典临床教学病例，已去标识"
      },
      "sourceNote": "改编自《中国特发性面神经麻痹诊治指南》经典临床教学病例，已去标识"
    }
  ],
  "neurosurgery": [
    {
      "id": "nsurg_icp_01",
      "department": "neurosurgery",
      "title": "进行性头痛呕吐",
      "sex": "female",
      "ageRange": [
        30,
        50
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "进行性头痛呕吐",
      "initialComplexity": -60,
      "initialFace": "F5",
      "chiefComplaint": "「头越来越疼，还吐，看东西有点花。」",
      "medicalRecord": "进行性头痛伴呕吐，可有视物模糊；无明确外伤。",
      "patientStatement": "「躺着也疼，吐了也不舒服。」",
      "physicalExam": "T 36.7℃ P 62 次/分 R 16 次/分 BP 140/90 mmHg。神清，可有视乳头水肿线索，颈可稍抵抗。",
      "faceProgression": [
        "F5",
        "F4",
        "F5"
      ],
      "complexityProgression": [
        -60,
        -54,
        -66
      ],
      "labelProgression": [
        "进行性头痛呕吐",
        "颅内压增高待查",
        "颅高压"
      ],
      "exams": [
        {
          "id": "head_ct",
          "result": "占位/脑积水线索",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "coag",
          "result": "术前评估",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "icp",
          "label": "颅内压增高待查",
          "correct": true,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "migraine",
          "label": "偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "htn_headache",
          "label": "高血压相关头痛",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "sinus",
          "label": "鼻窦炎",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "tumor_suspect",
          "label": "颅内占位待排",
          "correct": false,
          "primaryDept": "neurosurgery"
        }
      ],
      "correctDiagnosisId": "icp",
      "correctDrugIds": [
        "mannitol_iv"
      ],
      "decoyDrugIds": [
        "ibuprofen",
        "aspirin"
      ],
      "correctDeviceIds": [
        "monitor_multi"
      ],
      "handoffTip": "影像优先；甘露醇使用指征。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "nsurg_icp_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "头痛进行性加重伴视物模糊 1 周",
        "presentIllness": "1 周来头痛进行性加重，晨起重，伴恶心，近 2 日视物模糊。无发热。需排除占位/颅高压。",
        "pastHistory": "否认肿瘤史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无特殊嗜好",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "否认类似病史",
        "physicalExam": "T 36.6℃ P 70 次/分 R 16 次/分 BP 128/78 mmHg。眼底可有视盘水肿（教学描述）。",
        "specialtyExam": "神经外：瞳孔等大等圆",
        "auxExamsOnArrival": "外院头颅 CT 可疑异常（教学）",
        "preArrivalImpression": "头痛待查，颅高压？",
        "arrivalPlanNote": "完善头颅 CT/MRI；神经外科评估；甘露醇仅按医嘱【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "nsurg_mtbi_01",
      "department": "neurosurgery",
      "title": "头部外伤后头痛",
      "sex": "male",
      "ageRange": [
        20,
        45
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "头部外伤后头痛",
      "initialComplexity": -32,
      "initialFace": "F3",
      "chiefComplaint": "「撞了头，有点晕，想吐。」",
      "medicalRecord": "头部外伤后短暂意识改变或无，GCS 高分；需观察恶化。",
      "patientStatement": "「就摔一下，现在头还嗡。」",
      "physicalExam": "T 36.6℃ P 80 次/分 R 18 次/分 BP 124/76 mmHg。头皮挫伤，神经系统粗测阴性。",
      "faceProgression": [
        "F3",
        "F2",
        "F3"
      ],
      "complexityProgression": [
        -32,
        -26,
        -36
      ],
      "labelProgression": [
        "头部外伤后头痛",
        "轻型颅脑外伤",
        "观察中"
      ],
      "exams": [
        {
          "id": "head_ct",
          "result": "可无明显颅内血肿",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "ecg",
          "result": "大致正常",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "coag",
          "result": "大致正常",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "mtbi",
          "label": "轻型颅脑外伤",
          "correct": true,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "migraine",
          "label": "偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "drunk",
          "label": "酒精中毒",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "sah",
          "label": "蛛网膜下腔出血",
          "correct": false,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "cervical",
          "label": "颈椎扭伤",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "mtbi",
      "correctDrugIds": [
        "acetaminophen"
      ],
      "decoyDrugIds": [
        "mannitol_iv",
        "morphine_inj"
      ],
      "correctDeviceIds": [
        "monitor_multi"
      ],
      "handoffTip": "观察神经功能恶化；避免不必要强脱水。",
      "deteriorationStep": -6,
      "deteriorationInterval": 55,
      "baseCaseId": "nsurg_mtbi_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "头部撞击后头痛头晕 6 小时",
        "presentIllness": "骑车摔倒枕部着地，当时可有短暂意识不清数秒，现头痛头晕，无喷射性呕吐，无抽搐。",
        "pastHistory": "既往体健",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "偶饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "T 36.5℃ P 84 次/分 R 18 次/分 BP 126/78 mmHg。GCS 15，枕部头皮肿，无定位体征。",
        "specialtyExam": "伤口：头皮血肿，无开放污染",
        "auxExamsOnArrival": "头颅 CT 未见明显颅内出血（教学）",
        "preArrivalImpression": "颅脑外伤",
        "arrivalPlanNote": "观察病情变化；止痛；告知迟发血肿警告症状",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "nsurg_sah_01",
      "department": "neurosurgery",
      "title": "爆裂样头痛",
      "sex": "male",
      "ageRange": [
        40,
        65
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "蛛网膜下腔出血",
      "initialComplexity": -92,
      "initialFace": "F7",
      "chiefComplaint": "「头像炸开一样，吐了，眼前发黑。」",
      "medicalRecord": "中年男性。活动后突发爆炸样头痛、呕吐。",
      "patientStatement": "「这辈子没这么疼过……想睡。」",
      "physicalExam": "痛苦面容；颈抵抗；局灶体征可缺如。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -92,
        -80,
        -55
      ],
      "labelProgression": [
        "蛛网膜下腔出血",
        "SAH",
        "SAH稳定"
      ],
      "exams": [
        {
          "id": "head_ct",
          "result": "蛛网膜下腔高密度",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "cbc",
          "result": "应激性升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "ecg",
          "result": "继发改变",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "sah",
          "label": "蛛网膜下腔出血",
          "correct": true,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "migraine",
          "label": "偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "meningitis",
          "label": "脑膜炎",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "htn_head",
          "label": "高血压头痛",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "migraine2",
          "label": "偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "sah",
      "correctDrugIds": [
        "nimodipine",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "aspirin",
        "clopidogrel"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy"
      ],
      "handoffTip": "禁抗血小板，血管评估。",
      "deteriorationStep": -14,
      "deteriorationInterval": 30,
      "baseCaseId": "nsurg_sah_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "突发剧烈头痛伴呕吐数小时",
        "presentIllness": "急性起病，头痛达高峰快，伴呕吐，可有一过性意识不清。",
        "pastHistory": "可有高血压或「偶发头痛」史",
        "allergyHistory": "否认药物过敏史",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "痛苦面容或意识变差；颈抵抗；局灶体征可缺如。",
        "specialtyExam": "神经外科专科：神志、瞳孔、局灶体征见查体。",
        "auxExamsOnArrival": "外院或急诊 CT 提示蛛网膜下腔出血（示例，加引号）",
        "preArrivalImpression": "突发头痛待查（蛛网膜下腔出血？偏头痛？）",
        "arrivalPlanNote": "绝对卧床意向，急查头颅 CT，神经外科会诊",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《脑动脉瘤破裂致蛛网膜下腔出血介入治疗一例》，URL：https://m.iiyi.com/bl/d-61090.html。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《脑动脉瘤破裂致蛛网膜下腔出血介入治疗一例》，URL：https://m.iiyi.com/bl/d-61090.html。已去标识，虚构教学用途。"
    },
    {
      "id": "nsurg_sdh_01",
      "department": "neurosurgery",
      "title": "外伤后意识下降",
      "sex": "male",
      "ageRange": [
        25,
        70
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "颅脑外伤",
      "initialComplexity": -88,
      "initialFace": "F7",
      "chiefComplaint": "家属：「撞到头以后越来越不清醒。」",
      "medicalRecord": "明确头部外伤史。伤后曾能对答，随后嗜睡。",
      "patientStatement": "「头……晕……」",
      "physicalExam": "GCS 下降；瞳孔不等大可能；头皮血肿。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -88,
        -78,
        -55
      ],
      "labelProgression": [
        "颅脑外伤",
        "颅内血肿",
        "血肿术后"
      ],
      "exams": [
        {
          "id": "head_ct",
          "result": "颅内血肿/中线移位",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "cbc",
          "result": "关注血红蛋白",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "coag",
          "result": "术前评估",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "tbi",
          "label": "创伤性颅内血肿",
          "correct": true,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "drunk",
          "label": "单纯酒精中毒",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "stroke",
          "label": "原发性脑梗死",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "syncope",
          "label": "晕厥后跌倒",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "stroke2",
          "label": "缺血性卒中",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "tbi",
      "correctDrugIds": [
        "ns_iv"
      ],
      "decoyDrugIds": [
        "heparin",
        "aspirin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "suction"
      ],
      "handoffTip": "禁抗凝，紧急手术评估。",
      "deteriorationStep": -14,
      "deteriorationInterval": 30,
      "baseCaseId": "nsurg_sdh_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "头部外伤后意识障碍数小时",
        "presentIllness": "外伤后中间清醒或进行性恶化，呕吐可有。",
        "pastHistory": "心房颤动史 3 年，规律服用华法林钠片，近期 INR 监测不规律。",
        "allergyHistory": "否认",
        "personalHistory": "可有酒后跌伤背景",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "GCS 下降；瞳孔不等大可能；头皮血肿或骨折征。",
        "specialtyExam": "神经外科专科：神志、瞳孔、局灶体征见查体。",
        "auxExamsOnArrival": "暂缺或外院 CT",
        "preArrivalImpression": "颅脑外伤，颅内血肿待排",
        "arrivalPlanNote": "生命支持，急查 CT，备手术",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "nsurg_prolactinoma_01",
      "department": "neurosurgery",
      "title": "闭经溢乳伴视野缺损",
      "sex": "female",
      "ageRange": [
        25,
        38
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "鞍区占位待查",
      "initialComplexity": -30,
      "initialFace": "F2",
      "chiefComplaint": "「停经一年还莫名泌乳，最近两边余光看东西总像挡了帘子。」",
      "medicalRecord": "育龄女性，非哺乳期闭经溢乳 1 年，近 3 月双颞侧视物缺损伴轻度额部隐痛；外院泌乳素显著升高 >200 ng/mL。",
      "patientStatement": "「没怀孕却停经还有乳汁，走路老蹭到门框，听说脑子里长了垂体瘤。」",
      "physicalExam": "T 36.5℃ P 72 次/分 R 16 次/分 BP 114/70 mmHg。神清，双侧乳房挤压见少许乳汁样液，视野粗测示双颞侧偏盲，余神经系统无明显异常。",
      "faceProgression": [
        "F2",
        "F1",
        "F4"
      ],
      "complexityProgression": [
        -30,
        -18,
        -44
      ],
      "labelProgression": [
        "鞍区占位待查",
        "垂体泌乳素瘤",
        "视交叉受压加重"
      ],
      "exams": [
        {
          "id": "mri",
          "result": "鞍区 1.5 cm 实性腺瘤向上轻度压迫视交叉，无卒中出血",
          "displayName": "磁共振成像（MRI）",
          "timeCost": 30
        },
        {
          "id": "hcg",
          "result": "尿/血 HCG 阴性（排除妊娠）",
          "displayName": "人绒毛膜促性腺激素（HCG）",
          "timeCost": 10
        },
        {
          "id": "tsh",
          "result": "TSH 轻度偏低/正常低限（排除原发甲减致高 PRL）",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        },
        {
          "id": "ft4",
          "result": "FT4 正常低限",
          "displayName": "游离甲状腺素（FT4）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "prolactinoma",
          "label": "垂体泌乳素瘤（高泌乳素血症）",
          "correct": true,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "hypothyroid_prl",
          "label": "原发性甲状腺功能减退症",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "icp_tumor",
          "label": "急性颅内压增高（垂体卒中）",
          "correct": false,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "migraine_vis",
          "label": "视觉先兆偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "drug_prl",
          "label": "药物性高泌乳素血症",
          "correct": false,
          "primaryDept": "psychiatry"
        }
      ],
      "correctDiagnosisId": "prolactinoma",
      "correctDrugIds": [
        "cabergoline"
      ],
      "decoyDrugIds": [
        "metoclopramide",
        "haloperidol"
      ],
      "correctDeviceIds": [],
      "handoffTip": "垂体泌乳素瘤不同于多数鞍区肿瘤，首选多巴胺受体激动剂（如卡麦角林）药物缩瘤，禁用多巴胺拮抗剂（如胃复安、氟哌啶醇）。",
      "deteriorationStep": -7,
      "deteriorationInterval": 60,
      "baseCaseId": "nsurg_prolactinoma_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "闭经、溢乳 1 年，双颞侧视野缺损 3 月",
        "presentIllness": "1 年前无明显诱因闭经并出现双侧乳头自发性溢乳，未服用胃动力药或抗精神病药。近 3 月自觉双侧外周视野变窄伴偶发额部隐痛，外院测血清 PRL >200 ng/mL。",
        "pastHistory": "否认抗精神病药或胃复安长期服用史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无烟酒嗜好",
        "maritalObstetricHistory": "已婚未育；既往月经规律，近 1 年闭经",
        "familyHistory": "否认垂体瘤家族史",
        "physicalExam": "T 36.5℃ P 72 次/分 BP 114/70 mmHg。神清，双乳挤压见乳白色分泌物，粗测双颞侧偏盲。",
        "specialtyExam": "神经外科：典型视交叉受压体征，无剧烈头痛呕吐及眼睑下垂（无垂体卒中征象）",
        "auxExamsOnArrival": "鞍区增强 MRI 示垂体腺瘤压迫视交叉；HCG 阴性；PRL >200 ng/mL",
        "preArrivalImpression": "垂体泌乳素瘤伴高泌乳素血症",
        "arrivalPlanNote": "首选多巴胺受体激动剂卡麦角林规范缩瘤降 PRL，严密随访视野与 MRI，若药物不耐受或视力急剧恶化再评估经鼻蝶手术【审】",
        "recordSignedBy": "神经外科门诊医师（系统）",
        "sourceNote": "改编自《中国垂体催乳素腺瘤诊治共识》神经外科公开教学病例，已去标识"
      },
      "sourceNote": "改编自《中国垂体催乳素腺瘤诊治共识》神经外科公开教学病例，已去标识"
    },
    {
      "id": "nsurg_tn_01",
      "department": "neurosurgery",
      "title": "面部电击样剧痛",
      "sex": "male",
      "ageRange": [
        55,
        72
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "单侧面部剧痛",
      "initialComplexity": -26,
      "initialFace": "F3",
      "chiefComplaint": "「右脸一碰鼻翼就像过电、刀割一样剧痛，洗脸刷牙都不敢。」",
      "medicalRecord": "右侧鼻翼及上唇区阵发性电击样剧痛 3 年，加重 1 周；持续数秒突发突止，有明确扳机点，间歇期完全正常，面部感觉正常。",
      "patientStatement": "「疼起来像闪电劈在右脸上，十几秒就过去了，拔了两颗牙根本不管用。」",
      "physicalExam": "T 36.5℃ P 76 次/分 R 17 次/分 BP 134/80 mmHg。痛苦面容，右侧鼻翼旁见触痛扳机点；三叉神经分布区痛温触觉正常，角膜反射正常，咀嚼肌力正常。",
      "faceProgression": [
        "F3",
        "F1",
        "F4"
      ],
      "complexityProgression": [
        -26,
        -16,
        -36
      ],
      "labelProgression": [
        "单侧面部剧痛",
        "原发性三叉神经痛",
        "疼痛频繁发作"
      ],
      "exams": [
        {
          "id": "mri",
          "result": "3D-TOF/CISS 提示右侧三叉神经 REZ 区见小脑上动脉血管袢压迫，未见肿瘤占位",
          "displayName": "磁共振成像（MRI）",
          "timeCost": 30
        },
        {
          "id": "cbc",
          "result": "血常规正常（卡马西平用药前基线）",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "hepatic",
          "result": "肝功能正常（抗惊厥药用药前基线）",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "trigeminal_neuralgia",
          "label": "原发性三叉神经痛（右侧）",
          "correct": true,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "dental_pain",
          "label": "急性牙髓炎",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "herpes_face",
          "label": "面部带状疱疹神经痛",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "migraine_face",
          "label": "偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "cpa_tumor",
          "label": "桥小脑角占位（继发三叉神经痛）",
          "correct": false,
          "primaryDept": "neurosurgery"
        }
      ],
      "correctDiagnosisId": "trigeminal_neuralgia",
      "correctDrugIds": [
        "carbamazepine",
        "gabapentin"
      ],
      "decoyDrugIds": [
        "ibuprofen",
        "morphine_inj"
      ],
      "correctDeviceIds": [],
      "handoffTip": "典型扳机点+电击样剧痛且无感觉减退提示原发三叉神经痛；一线选卡马西平/加巴喷丁，药物难治再评估微血管减压术。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "nsurg_tn_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "右侧面部阵发性电击样剧痛 3 年，加重 1 周",
        "presentIllness": "3 年前起无诱因出现右侧鼻翼及上唇旁突发刀割电击样剧痛，每次持续数秒至数十秒，说话、洗脸、刷牙均可诱发，间歇期完全正常。外院误按牙痛拔牙无效，近 1 周发作加密。",
        "pastHistory": "高血压 4 年，控制可",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.5℃ P 76 次/分 BP 134/80 mmHg。右侧鼻翼旁见扳机点，面部痛温触觉对称正常，角膜反射灵敏，无听力减退。",
        "specialtyExam": "神经外科：三叉神经 V2/V3 支典型神经痛，无阳性颅神经缺损体征",
        "auxExamsOnArrival": "头颅 MRI 示小脑上动脉压迫三叉神经根入桥处，排除 CPA 占位；血常规及肝功正常",
        "preArrivalImpression": "原发性三叉神经痛（右侧）",
        "arrivalPlanNote": "一线予卡马西平联合加巴喷丁滴定镇痛并监测血象肝功，普通 NSAIDs 及阿片无效；若药物耐药择期评估微血管减压术（MVD）【审】",
        "recordSignedBy": "神经外科门诊医师（系统）",
        "sourceNote": "改编自《中国三叉神经痛诊疗专家共识》神经外科公开教学病例，已去标识"
      },
      "sourceNote": "改编自《中国三叉神经痛诊疗专家共识》神经外科公开教学病例，已去标识"
    }
  ],
  "endocrinology": [
    {
      "id": "endo_adrenal_crisis_01",
      "department": "endocrinology",
      "title": "发热呕吐低血压色素沉着",
      "sex": "male",
      "ageRange": [
        30,
        70
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "发热呕吐低血压色素沉着",
      "initialComplexity": -92,
      "initialFace": "F6",
      "chiefComplaint": "「发冷恶心，站起来就晕，皮肤也越来越黑。」",
      "medicalRecord": "发热、恶心呕吐、低血压与乏力，皮肤色素沉着，到院循环不稳；可有低钠高钾。提示肾上腺皮质功能减退危象。",
      "patientStatement": "「一点力气都没有，想吐。」",
      "physicalExam": "T 38.6℃ P 115 次/分 R 22 次/分 BP 80/45 mmHg。神志淡漠，全身皮肤色素沉着，脱水貌。",
      "faceProgression": [
        "F6",
        "F7",
        "F9"
      ],
      "complexityProgression": [
        -92,
        -84,
        -55
      ],
      "labelProgression": [
        "发热呕吐低血压色素沉着",
        "肾上腺危象",
        "危象缓解"
      ],
      "exams": [
        {
          "id": "cmp",
          "result": "低钠、高钾倾向",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "可有低血糖",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cbc",
          "result": "可有嗜酸细胞变化",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "abg",
          "result": "可有代谢性酸中毒",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "感染指标可升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "culture_blood",
          "result": "感染筛查",
          "displayName": "血培养（血培养）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "adrenal_crisis",
          "label": "肾上腺危象（急性肾上腺皮质功能不全）",
          "correct": true,
          "primaryDept": "endocrinology"
        },
        {
          "id": "septic_shock",
          "label": "脓毒性休克",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "cardiogenic_shock",
          "label": "心源性休克",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "gastroenteritis",
          "label": "急性胃肠炎脱水",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "hypothyroid_coma",
          "label": "黏液水肿昏迷",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "adrenal_crisis",
      "correctDrugIds": [
        "hydrocortisone_iv",
        "ns_iv",
        "gs10_iv"
      ],
      "decoyDrugIds": [
        "metformin",
        "spironolactone",
        "morphine_inj"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump",
        "glucometer"
      ],
      "handoffTip": "立即糖皮质激素+液体复苏；勿等检验再给激素。",
      "deteriorationStep": -15,
      "deteriorationInterval": 25,
      "baseCaseId": "endo_adrenal_crisis_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "发热恶心伴低血压、乏力加重 2 天",
        "presentIllness": "渐进性乏力纳差，近 2 日发热呕吐，晕厥倾向，皮肤变黑。到院低血压。",
        "pastHistory": "可有慢性肾上腺皮质功能减退或结核等相关史（教学）",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "低血压、色素沉着、脱水、神志淡漠",
        "specialtyExam": "内分泌：肾上腺危象评估",
        "auxExamsOnArrival": "电解质示低钠高钾倾向（教学）",
        "preArrivalImpression": "休克待查（感染？肾上腺？）",
        "arrivalPlanNote": "立即氢化可的松与补液，监护，完善感染与激素评估",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自天山医学院肾上腺危象教学病例，已去标识"
      },
      "sourceNote": "改编自天山医学院肾上腺危象教学病例，已去标识"
    },
    {
      "id": "endo_dka_01",
      "department": "endocrinology",
      "title": "呕吐深大呼吸",
      "sex": "female",
      "ageRange": [
        18,
        28
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "高血糖急症",
      "initialComplexity": -88,
      "initialFace": "F7",
      "chiefComplaint": "「吐了，口渴，呼吸深。」",
      "medicalRecord": "女 22 岁，1 型糖尿病 5 年，近期自行减量胰岛素。",
      "patientStatement": "「喝很多水还是渴，今天晕乎乎。」",
      "physicalExam": "脱水貌，深大呼吸。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -88,
        -80,
        -50
      ],
      "labelProgression": [
        "高血糖急症",
        "DKA",
        "DKA缓解"
      ],
      "exams": [
        {
          "id": "glu",
          "result": "血糖极高",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "abg",
          "result": "代谢性酸中毒",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        },
        {
          "id": "ketone",
          "result": "血酮阳性",
          "displayName": "血酮体（酮体）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "dka",
          "label": "糖尿病酮症酸中毒",
          "correct": true,
          "primaryDept": "endocrinology"
        },
        {
          "id": "hypogly",
          "label": "低血糖",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "lactic",
          "label": "乳酸酸中毒",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "ge",
          "label": "急性胃肠炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "hhs",
          "label": "高渗高血糖综合征",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "dka",
      "correctDrugIds": [
        "ns_iv",
        "insulin_r",
        "kcl_iv"
      ],
      "decoyDrugIds": [
        "metformin",
        "pred_tab"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "glucometer",
        "infusion_pump"
      ],
      "handoffTip": "补液+胰岛素，监测钾与神志。",
      "deteriorationStep": -14,
      "deteriorationInterval": 35,
      "baseCaseId": "endo_dka_01",
      "canBecomeCritical": true,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族，学生；本人陈述",
        "chiefComplaintFormal": "多饮多尿伴呕吐、深大呼吸 1 天",
        "presentIllness": "1 型糖尿病 5 年。近 3 日因胃肠不适自行减少胰岛素剂量。今日烦渴、多尿加重，呕吐数次，呼吸深大，急诊就诊。",
        "pastHistory": "1 型糖尿病；否认慢性肾病",
        "allergyHistory": "否认",
        "personalHistory": "无吸烟饮酒",
        "maritalObstetricHistory": "未婚；月经规律",
        "familyHistory": "否认糖尿病家族史",
        "physicalExam": "脱水貌；深大呼吸；心率快；腹部软无明显腹膜炎体征",
        "specialtyExam": "内分泌：无突眼；甲状腺不大",
        "auxExamsOnArrival": "「末梢血糖极高；血气代谢性酸中毒；血酮阳性」",
        "preArrivalImpression": "高血糖急症待查",
        "arrivalPlanNote": "补液与胰岛素方案评估，监测钾与神志",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "endo_dka_critical_01",
      "baseCaseId": "endo_dka_critical_01",
      "department": "endocrinology",
      "title": "呕吐腹痛深大呼吸昏迷前",
      "sex": "female",
      "ageRange": [
        14,
        35
      ],
      "critical": true,
      "canBecomeCritical": false,
      "needsAdmission": true,
      "initialLabel": "呕吐腹痛深大呼吸",
      "initialComplexity": -94,
      "initialFace": "F7",
      "chiefComplaint": "「吐个不停，肚子疼，喘得厉害，人发懵。」",
      "medicalRecord": "1 型或新发糖尿病背景。恶心呕吐腹痛，深大呼吸，到院神志淡漠、脱水征明显，血糖显著升高伴酮体阳性、严重代谢性酸中毒。",
      "patientStatement": "「口渴，但吐得喝不进去。」",
      "physicalExam": "T 37.0℃ P 120 次/分 R 28 次/分（深大）BP 90/55 mmHg。皮肤干燥，神志淡漠，呼气可有酮味（教学描述）。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -94,
        -86,
        -58
      ],
      "labelProgression": [
        "呕吐腹痛深大呼吸",
        "糖尿病酮症酸中毒",
        "酸中毒缓解"
      ],
      "exams": [
        {
          "id": "glu",
          "result": "血糖显著升高"
        },
        {
          "id": "ketone",
          "result": "血酮体阳性/升高"
        },
        {
          "id": "abg",
          "result": "严重代谢性酸中毒"
        },
        {
          "id": "cmp",
          "result": "钾可高可低；注意阴离子间隙"
        }
      ],
      "diagnosisOptions": [
        {
          "id": "dka_critical",
          "label": "糖尿病酮症酸中毒",
          "correct": true,
          "primaryDept": "endocrinology"
        },
        {
          "id": "hhs",
          "label": "高渗高血糖状态",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "acute_abdomen",
          "label": "急腹症",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "lactic_acidosis",
          "label": "乳酸酸中毒",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "gastroenteritis",
          "label": "急性胃肠炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        }
      ],
      "correctDiagnosisId": "dka_critical",
      "correctDrugIds": [
        "ns_iv",
        "insulin_r",
        "kcl_iv"
      ],
      "decoyDrugIds": [
        "metformin",
        "pred_tab",
        "na_bicarb"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "glucometer",
        "infusion_pump",
        "urine_monitor"
      ],
      "handoffTip": "液体复苏与胰岛素降糖；补钾策略优先于盲目补碱；监测神志与尿量。",
      "deteriorationStep": -15,
      "deteriorationInterval": 30,
      "criticalId": true,
      "sourceNote": "改编自天山医学院 DKA 危重教学病例，已去标识。",
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人及家属陈述",
        "chiefComplaintFormal": "恶心呕吐腹痛伴呼吸深大、神志淡漠 1 天",
        "presentIllness": "多饮多尿后出现恶心呕吐腹痛，呼吸深大，逐渐神志变差。可有感染诱因（教学）。",
        "pastHistory": "糖尿病史或新发（教学）",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "未婚或已婚（教学设定）；育龄者否认停经（教学）",
        "familyHistory": "可有糖尿病家族史",
        "physicalExam": "脱水征、深大呼吸、心动过速、神志淡漠",
        "specialtyExam": "内分泌：DKA 危重征象",
        "auxExamsOnArrival": "指尖血糖显著升高；血气示代谢性酸中毒（教学）",
        "preArrivalImpression": "高血糖伴酸中毒待查",
        "arrivalPlanNote": "补液胰岛素、监测钾与神志、寻找诱因",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自天山医学院 DKA 危重教学病例，已去标识"
      }
    },
    {
      "id": "endo_hyperthyroid_01",
      "department": "endocrinology",
      "title": "心悸怕热消瘦",
      "sex": "female",
      "ageRange": [
        28,
        40
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "心悸消瘦",
      "initialComplexity": -28,
      "initialFace": "F2",
      "chiefComplaint": "「心慌、手抖、消瘦。」",
      "medicalRecord": "女 34 岁，食欲好但体重下降。",
      "patientStatement": "「特别怕热，睡觉也心跳快。」",
      "physicalExam": "HR 108 次/分；手细颤；甲状腺可一度肿大。",
      "faceProgression": [
        "F2",
        "F3",
        "F2"
      ],
      "complexityProgression": [
        -28,
        -32,
        -24
      ],
      "labelProgression": [
        "心悸消瘦",
        "甲亢",
        "甲亢"
      ],
      "exams": [
        {
          "id": "tsh",
          "result": "TSH 降低",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        },
        {
          "id": "ft4",
          "result": "FT4 升高",
          "displayName": "游离甲状腺素（FT4）",
          "timeCost": 20
        },
        {
          "id": "ecg",
          "result": "窦速",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "hyperthyr",
          "label": "甲状腺功能亢进症",
          "correct": true,
          "primaryDept": "endocrinology"
        },
        {
          "id": "anxiety",
          "label": "焦虑障碍",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "menopause",
          "label": "更年期综合征",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "pheo",
          "label": "嗜铬细胞瘤",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "subacute",
          "label": "亚急性甲状腺炎",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "hyperthyr",
      "correctDrugIds": [
        "methimazole"
      ],
      "decoyDrugIds": [
        "sertraline",
        "levothyroxine"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "抗甲状腺药物，门诊随访。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "endo_hyperthyroid_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "心悸、怕热、消瘦数周",
        "presentIllness": "近 2 月怕热多汗、心悸、手抖，食欲好但体重下降约 4 kg，睡眠差。无明确高热危象表现。",
        "pastHistory": "既往体健；否认心脏病",
        "allergyHistory": "否认",
        "personalHistory": "无吸烟；职员",
        "maritalObstetricHistory": "已婚未孕；月经量偏少",
        "familyHistory": "母亲有甲状腺疾病史",
        "physicalExam": "HR 108 次/分；手细颤；甲状腺可一度肿大；无湿啰音",
        "specialtyExam": "甲状腺触诊：质韧，无结节触及（简化）",
        "auxExamsOnArrival": "外院「TSH 降低」",
        "preArrivalImpression": "甲状腺功能异常？焦虑？",
        "arrivalPlanNote": "完善甲功与心电图后门诊评估",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "endo_hypothyroid_01",
      "department": "endocrinology",
      "title": "乏力怕冷体重增加",
      "sex": "female",
      "ageRange": [
        30,
        50
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "乏力怕冷体重增加",
      "initialComplexity": -28,
      "initialFace": "F2",
      "chiefComplaint": "「特别怕冷，没劲，体重还往上长。」",
      "medicalRecord": "女，约 30–50 岁。进行性乏力、怕冷、体重增加、便秘、皮肤干燥；可有月经紊乱。",
      "patientStatement": "「夏天还穿着厚衣服，脑子反应也慢。」",
      "physicalExam": "T 36.2℃ P 58 次/分 R 16 次/分 BP 110/70 mmHg。表情可淡漠，皮肤干燥，甲状腺未触及肿大。",
      "faceProgression": [
        "F2",
        "F3",
        "F2"
      ],
      "complexityProgression": [
        -28,
        -32,
        -24
      ],
      "labelProgression": [
        "乏力怕冷体重增加",
        "中枢性甲减",
        "甲减"
      ],
      "exams": [
        {
          "id": "tsh",
          "result": "正常或偏低",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        },
        {
          "id": "ft4",
          "result": "降低",
          "displayName": "游离甲状腺素（FT4）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "可有轻度贫血",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "lip",
          "result": "胆固醇可升高",
          "displayName": "血脂面板（血脂）",
          "timeCost": 20
        },
        {
          "id": "us_thyroid",
          "result": "可有弥漫性改变",
          "displayName": "甲状腺超声检查（甲状腺 US）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "central_hypothyroid",
          "label": "中枢性甲状腺功能减退",
          "correct": true,
          "primaryDept": "endocrinology"
        },
        {
          "id": "depression",
          "label": "抑郁发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "anemia",
          "label": "贫血待查",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "ckd",
          "label": "慢性肾脏病",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "primary_hypothyroid",
          "label": "原发性甲状腺功能减退",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "central_hypothyroid",
      "correctDrugIds": [
        "levothyroxine"
      ],
      "decoyDrugIds": [
        "methimazole",
        "sertraline"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "左甲状腺素替代；启动前评估肾上腺皮质功能。",
      "deteriorationStep": -6,
      "deteriorationInterval": 55,
      "baseCaseId": "endo_hypothyroid_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "乏力怕冷伴体重增加数月",
        "presentIllness": "数月来渐进性乏力、怕冷、体重增加、便秘、皮肤干燥，可有记忆力减退与声音低沉。无高热、无眼球突出。",
        "pastHistory": "既往体健；否认颈部手术与放射性碘治疗史（教学）",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "无吸烟；偶饮酒",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "母亲可有甲状腺疾病史（教学）",
        "physicalExam": "T 36.2℃ P 58 次/分 R 16 次/分 BP 110/70 mmHg。皮肤干冷，表情可迟缓，甲状腺未触及肿大。",
        "specialtyExam": "内分泌：腱反射松弛期延长（教学描述）",
        "auxExamsOnArrival": "外院「T4 降低，TSH 不高」",
        "preArrivalImpression": "乏力待查（甲减？抑郁？贫血？）",
        "arrivalPlanNote": "完善甲功与血脂等",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自 Loyola CASE 1 THYROID DISEASE，已去标识"
      },
      "sourceNote": "改编自 Loyola CASE 1 THYROID DISEASE，已去标识"
    },
    {
      "id": "endo_t2dm_01",
      "department": "endocrinology",
      "title": "多饮多尿消瘦",
      "sex": "male",
      "ageRange": [
        45,
        60
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "多饮多尿消瘦",
      "initialComplexity": -25,
      "initialFace": "F2",
      "chiefComplaint": "「老口渴，尿也多，人瘦了。」",
      "medicalRecord": "中年男，多饮多尿体重下降，随机血糖升高。",
      "patientStatement": "「一晚上起来尿好几回。」",
      "physicalExam": "T 36.5℃ P 82 次/分 R 18 次/分 BP 138/86 mmHg。BMI 可偏高，无急腹症。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -25,
        -22,
        -28
      ],
      "labelProgression": [
        "多饮多尿消瘦",
        "2型糖尿病",
        "糖尿病"
      ],
      "exams": [
        {
          "id": "glu",
          "result": "显著升高",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "hba1c",
          "result": "升高",
          "displayName": "糖化血红蛋白（HbA1c）",
          "timeCost": 20
        },
        {
          "id": "ua",
          "result": "尿糖阳性，酮体阴性",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "大致正常",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "t2dm",
          "label": "2型糖尿病",
          "correct": true,
          "primaryDept": "endocrinology"
        },
        {
          "id": "t1dm",
          "label": "1型糖尿病",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "di",
          "label": "尿崩症",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "uti",
          "label": "尿路感染",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "hyperthyroid",
          "label": "甲状腺功能亢进",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "t2dm",
      "correctDrugIds": [
        "metformin"
      ],
      "decoyDrugIds": [
        "insulin_r",
        "metformin"
      ],
      "correctDeviceIds": [
        "glucometer"
      ],
      "handoffTip": "教育与生活方式；药物。",
      "deteriorationStep": -5,
      "deteriorationInterval": 60,
      "baseCaseId": "endo_t2dm_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "多尿、多饮、多食伴体重下降 3 个月",
        "presentIllness": "3 个月来多尿多饮多食，体重下降约 7 kg。无酮症酸中毒表现。",
        "pastHistory": "胆囊切除史",
        "allergyHistory": "青霉素过敏",
        "personalHistory": "吸烟 10 年",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "母亲糖尿病",
        "physicalExam": "T 36.5℃ P 75 次/分 R 18 次/分 BP 120/70 mmHg。BMI 偏高，甲状腺不大，双足背动脉可及。",
        "specialtyExam": "内分泌：无突眼",
        "auxExamsOnArrival": "糖化血红蛋白升高；OGTT 异常（教学）",
        "preArrivalImpression": "多饮多尿待查",
        "arrivalPlanNote": "完善血糖相关检查；生活方式与药物治疗【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自公开标准化病人「内分泌系统病例标准化病人——糖尿病」（重庆医科大学），已去标识"
      },
      "sourceNote": "改编自公开标准化病人「内分泌系统病例标准化病人——糖尿病」（重庆医科大学），已去标识"
    },
    {
      "id": "endo_hypoglycemia_01",
      "department": "endocrinology",
      "title": "大汗心悸意识模糊",
      "sex": "male",
      "ageRange": [
        58,
        76
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "低血糖危象",
      "initialComplexity": -92,
      "initialFace": "F7",
      "chiefComplaint": "「早上打了胰岛素没吃早饭，现在浑身冷汗、喊不醒了。」",
      "medicalRecord": "2 型糖尿病长期使用胰岛素及磺脲类，今晨空腹注射胰岛素后未进餐，1 小时后大汗、手抖、迅速陷入嗜睡昏迷。",
      "patientStatement": "「（家属代诉）浑身湿透、直哆嗦，说话含糊，几分钟就叫不答应了。」",
      "physicalExam": "T 36.1℃ P 112 次/分 R 20 次/分 BP 138/82 mmHg。浅昏迷，大汗淋漓，皮肤湿冷，瞳孔等大等圆，无局灶偏瘫，病理征阴性。",
      "faceProgression": [
        "F7",
        "F5",
        "F1"
      ],
      "complexityProgression": [
        -92,
        -62,
        -20
      ],
      "labelProgression": [
        "低血糖危象",
        "血糖回升中",
        "神志转清"
      ],
      "exams": [
        {
          "id": "glu",
          "result": "指尖及静脉血糖 1.9 mmol/L（重度低血糖危急值）",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cmp",
          "result": "血钾 3.7 mmol/L，血钠 139 mmol/L",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "head_ct",
          "result": "未见颅内出血（排除脑卒中）",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "ecg",
          "result": "窦性心动过速，112 次/分",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "severe_hypoglycemia",
          "label": "重度低血糖昏迷",
          "correct": true,
          "primaryDept": "endocrinology"
        },
        {
          "id": "dka_coma",
          "label": "糖尿病酮症酸中毒昏迷",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "acute_stroke",
          "label": "急性脑出血",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "sepsis_shock",
          "label": "脓毒性休克",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "acs_syncope",
          "label": "急性心肌梗死",
          "correct": false,
          "primaryDept": "cardiology"
        }
      ],
      "correctDiagnosisId": "severe_hypoglycemia",
      "correctDrugIds": [
        "gs10_iv",
        "glucagon_iv"
      ],
      "decoyDrugIds": [
        "insulin_r",
        "glimepiride"
      ],
      "correctDeviceIds": [
        "glucometer",
        "monitor_multi"
      ],
      "handoffTip": "意识障碍患者先测指尖血糖！重度低血糖立即静推/静滴葡萄糖及胰高血糖素，严禁误用胰岛素，警惕磺脲类致复发性低血糖。",
      "deteriorationStep": -12,
      "deteriorationInterval": 30,
      "baseCaseId": "endo_hypoglycemia_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚；病史由家属代诉",
        "chiefComplaintFormal": "突发大汗、意识障碍 1 小时",
        "presentIllness": "患者有 2 型糖尿病 10 年，今晨常规注射胰岛素并口服格列美脲后因赶时间未进早餐，约 1 小时后大汗淋漓、心慌手抖，随即呼之不应急送来诊。",
        "pastHistory": "2 型糖尿病 10 年；高血压 6 年",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.1℃ P 112 次/分 R 20 次/分 BP 138/82 mmHg。浅昏迷，皮肤湿冷大汗，无颈强及偏瘫。",
        "specialtyExam": "内分泌：典型 Whipple 三联征，急查指尖血糖 1.9 mmol/L",
        "auxExamsOnArrival": "指尖血糖 1.9 mmol/L；头颅 CT 排出血；ECG 窦速",
        "preArrivalImpression": "重度低血糖昏迷（药物相关）",
        "arrivalPlanNote": "立即建立静脉通路予高渗/10% 葡萄糖静注并联合胰高血糖素抢救，每 15–30 分钟复测指尖血糖，收治留观警惕磺脲类再发低血糖【审】",
        "recordSignedBy": "内分泌急诊医师（系统）",
        "sourceNote": "改编自《中国2型糖尿病防治指南》低血糖急症公开教学病例，已去标识"
      },
      "sourceNote": "改编自《中国2型糖尿病防治指南》低血糖急症公开教学病例，已去标识"
    },
    {
      "id": "endo_cdi_01",
      "department": "endocrinology",
      "title": "极度烦渴多尿低比重尿",
      "sex": "female",
      "ageRange": [
        26,
        44
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "多饮多尿待查",
      "initialComplexity": -30,
      "initialFace": "F2",
      "chiefComplaint": "「每天喝五六升冰水还是渴得受不了，半夜得起夜七八次，查血糖又正常。」",
      "medicalRecord": "多饮多尿 3 个月，日尿量 5–6 L，喜冷饮，多次查血糖正常；尿比重持续 1.002，血钠偏高。",
      "patientStatement": "「水杯一秒都离不了手，尿像白开水一样清，整夜睡不好觉。」",
      "physicalExam": "T 36.5℃ P 82 次/分 R 17 次/分 BP 112/70 mmHg。口唇稍干，皮肤弹性略差，甲状腺不大，心肺腹及神经系统查体无异常。",
      "faceProgression": [
        "F2",
        "F1",
        "F3"
      ],
      "complexityProgression": [
        -30,
        -18,
        -42
      ],
      "labelProgression": [
        "多饮多尿待查",
        "中枢性尿崩症",
        "高钠脱水加重"
      ],
      "exams": [
        {
          "id": "ua",
          "result": "尿比重 1.002（极低张尿），尿糖阴性，尿蛋白阴性",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "空腹血糖 5.0 mmol/L（排除糖尿病）",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cmp",
          "result": "血钠 147 mmol/L（轻度高钠血症），血钾正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "plasma_osmo",
          "result": "血浆渗透压 304 mOsm/kg（升高），伴低渗尿",
          "displayName": "血浆渗透压（渗透压）",
          "timeCost": 25
        },
        {
          "id": "mri",
          "result": "垂体后叶正常高信号消失，提示中枢性 AVP 缺乏",
          "displayName": "磁共振成像（MRI）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "central_di",
          "label": "中枢性尿崩症",
          "correct": true,
          "primaryDept": "endocrinology"
        },
        {
          "id": "dm_polyuria",
          "label": "2 型糖尿病",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "psychogenic_polydipsia",
          "label": "精神性烦渴",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "hypercalcemia_di",
          "label": "高钙血症肾性多尿",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "uti_freq",
          "label": "急性下尿路感染",
          "correct": false,
          "primaryDept": "general_internal"
        }
      ],
      "correctDiagnosisId": "central_di",
      "correctDrugIds": [
        "desmopressin"
      ],
      "decoyDrugIds": [
        "furosemide_tab",
        "hydrochlorothiazide"
      ],
      "correctDeviceIds": [],
      "handoffTip": "高血浆渗透压+低比重尿+血糖正常提示尿崩症，垂体 MRI 助定因；中枢性尿崩症首选去氨加压素（弥凝），随访血钠防水中毒。",
      "deteriorationStep": -7,
      "deteriorationInterval": 55,
      "baseCaseId": "endo_cdi_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "烦渴、多饮、多尿 3 个月",
        "presentIllness": "3 个月前无明显诱因出现极度口渴喜冷饮，每日饮水及排尿量达 5–6 L，夜尿 7–8 次，尿色清淡如水。外院多次测空腹及餐后血糖均正常。",
        "pastHistory": "否认糖尿病及肾脏病史；否认锂盐服药史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无烟酒嗜好",
        "maritalObstetricHistory": "已婚；月经基本规律",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.5℃ P 82 次/分 BP 112/70 mmHg。口唇稍干，心肺腹无阳性体征，视野粗测正常。",
        "specialtyExam": "内分泌：低张性多尿，禁水-加压素试验提示加压素反应良好",
        "auxExamsOnArrival": "尿比重 1.002，血糖 5.0 mmol/L，血钠 147 mmol/L，血浆渗透压 304 mOsm/kg，垂体 MRI 示后叶高信号消失",
        "preArrivalImpression": "中枢性尿崩症",
        "arrivalPlanNote": "予醋酸去氨加压素小剂量起始滴定，规律监测尿量及血钠防低钠水中毒，禁盲目利尿【审】",
        "recordSignedBy": "内分泌科门诊医师（系统）",
        "sourceNote": "改编自《中枢性尿崩症诊疗专家共识》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《中枢性尿崩症诊疗专家共识》公开临床教学病例，已去标识"
    }
  ],
  "gastroenterology": [
    {
      "id": "gi_gerd_01",
      "department": "gastroenterology",
      "title": "反酸烧心",
      "sex": "female",
      "ageRange": [
        35,
        55
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "反酸烧心",
      "initialComplexity": -18,
      "initialFace": "F1",
      "chiefComplaint": "「躺下就反酸烧心。」",
      "medicalRecord": "反复餐后反酸烧心，平卧加重；无报警症状。",
      "patientStatement": "「一躺就往上顶酸水。」",
      "physicalExam": "T 36.6℃ P 72 次/分 R 16 次/分 BP 118/70 mmHg。腹软无压痛。",
      "faceProgression": [
        "F1",
        "F0",
        "F1"
      ],
      "complexityProgression": [
        -18,
        -14,
        -20
      ],
      "labelProgression": [
        "反酸烧心",
        "胃食管反流病",
        "GERD"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "ecg",
          "result": "大致正常",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "hepatic",
          "result": "大致正常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cxr",
          "result": "大致正常",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "gerd",
          "label": "胃食管反流病",
          "correct": true,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "ua_angina",
          "label": "心绞痛",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "asthma",
          "label": "哮喘",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "pud",
          "label": "消化性溃疡",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "achalasia",
          "label": "贲门失弛缓",
          "correct": false,
          "primaryDept": "gastroenterology"
        }
      ],
      "correctDiagnosisId": "gerd",
      "correctDrugIds": [
        "omeprazole"
      ],
      "decoyDrugIds": [
        "nitroglycerin",
        "albuterol"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "经验性抑酸与生活方式；必要时胃镜。",
      "deteriorationStep": -3,
      "deteriorationInterval": 60,
      "baseCaseId": "gi_gerd_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反酸烧心 6 个月",
        "presentIllness": "反复饭后反酸烧心，平卧加重。无报警症状（无消瘦、黑便、进行性吞咽困难）。",
        "pastHistory": "否认溃疡手术史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无吸烟",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "T 36.6℃ P 72 次/分 R 16 次/分 BP 118/70 mmHg。腹软无压痛。",
        "specialtyExam": "无特殊",
        "auxExamsOnArrival": "无急诊阳性结果",
        "preArrivalImpression": "反酸待查",
        "arrivalPlanNote": "经验性抑酸与生活方式指导；必要时胃镜",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "gi_pancreatitis_01",
      "department": "gastroenterology",
      "title": "上腹痛向腰背放射",
      "sex": "male",
      "ageRange": [
        30,
        60
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "上腹痛",
      "initialComplexity": -62,
      "initialFace": "F4",
      "chiefComplaint": "「上腹钻心疼，还吐，弯着腰好一点。」",
      "medicalRecord": "饮酒或胆石背景。持续性上腹痛向腰背放射，恶心呕吐。",
      "patientStatement": "「昨晚喝多了，今天疼得冒汗。」",
      "physicalExam": "上腹压痛，反跳痛可不明显；肠鸣减弱可有。",
      "faceProgression": [
        "F4",
        "F5",
        "F3"
      ],
      "complexityProgression": [
        -62,
        -72,
        -48
      ],
      "labelProgression": [
        "上腹痛",
        "急性胰腺炎",
        "胰腺炎好转"
      ],
      "exams": [
        {
          "id": "amy",
          "result": "血淀粉酶显著升高",
          "displayName": "血淀粉酶（AMY）",
          "timeCost": 20
        },
        {
          "id": "lipase",
          "result": "脂肪酶显著升高",
          "displayName": "脂肪酶（LPS）",
          "timeCost": 20
        },
        {
          "id": "abd_ct",
          "result": "胰腺肿胀渗出",
          "displayName": "腹部计算机断层扫描（腹部 CT）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ap",
          "label": "急性胰腺炎",
          "correct": true,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "perf",
          "label": "消化道穿孔",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "acs",
          "label": "急性冠脉综合征",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "chole",
          "label": "急性胆囊炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "pv",
          "label": "空腔脏器穿孔",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "ap",
      "correctDrugIds": [
        "ns_iv",
        "omeprazole",
        "octreotide"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "metformin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump"
      ],
      "handoffTip": "禁食补液，警惕穿孔。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "gi_pancreatitis_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "上腹痛伴恶心呕吐数小时",
        "presentIllness": "持续性上腹痛，向腰背放射，呕吐后腹痛不完全缓解。",
        "pastHistory": "可有胆囊结石或饮酒史",
        "allergyHistory": "否认",
        "personalHistory": "饮酒史可有",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "上腹压痛，反跳痛可不明显；肠鸣减弱可有。",
        "specialtyExam": "消化专科：腹部压痛/反跳痛等见查体。",
        "auxExamsOnArrival": "急诊腹盆 CT 提示胰腺炎（示例，加引号）",
        "preArrivalImpression": "急性腹痛待查（胰腺炎？胆绞痛？）",
        "arrivalPlanNote": "禁食、补液、完善胰酶与影像",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《常规的急性胰腺炎的诊治过程个人记录》，URL：https://m.iiyi.com/bl/d-64835.html。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《常规的急性胰腺炎的诊治过程个人记录》，URL：https://m.iiyi.com/bl/d-64835.html。已去标识，虚构教学用途。"
    },
    {
      "id": "gi_ugib_01",
      "department": "gastroenterology",
      "title": "呕血黑便",
      "sex": "male",
      "ageRange": [
        35,
        70
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "消化道出血",
      "initialComplexity": -86,
      "initialFace": "F6",
      "chiefComplaint": "「吐血了，解黑便，头昏。」",
      "medicalRecord": "中年男性。可有溃疡或肝硬化背景。突发呕血/黑便，血压可下降。",
      "patientStatement": "「一下子眼前发黑，马桶里都是黑色的。」",
      "physicalExam": "贫血貌或冷汗；心率快；血压偏低；腹软或上腹压痛。",
      "faceProgression": [
        "F6",
        "F7",
        "F5"
      ],
      "complexityProgression": [
        -86,
        -92,
        -60
      ],
      "labelProgression": [
        "消化道出血",
        "上消化道出血",
        "出血稳定"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "血红蛋白下降",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "bun",
          "result": "BUN 升高",
          "displayName": "bun",
          "timeCost": 20
        },
        {
          "id": "ecg",
          "result": "窦速",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ugib",
          "label": "上消化道出血",
          "correct": true,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "hemopt",
          "label": "咯血",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "lgi",
          "label": "下消化道出血",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "epistaxis",
          "label": "鼻衄咽下",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "lower_gib",
          "label": "下消化道出血",
          "correct": false,
          "primaryDept": "gastroenterology"
        }
      ],
      "correctDiagnosisId": "ugib",
      "correctDrugIds": [
        "ns_iv",
        "pantoprazole_iv",
        "octreotide"
      ],
      "decoyDrugIds": [
        "aspirin",
        "heparin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump",
        "endoscope_gastroscope"
      ],
      "handoffTip": "禁抗栓，急诊胃镜。",
      "deteriorationStep": -14,
      "deteriorationInterval": 30,
      "baseCaseId": "gi_ugib_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "呕血、黑便伴头晕数小时",
        "presentIllness": "急性起病，呕鲜血或咖啡样物，黑便，可有晕厥。",
        "pastHistory": "消化性溃疡病史 2 年，间断服用非甾体抗炎药；否认肝硬化与肝炎史。",
        "allergyHistory": "否认",
        "personalHistory": "可有饮酒史",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "贫血貌或冷汗；心率快；血压偏低；腹软或上腹压痛。",
        "specialtyExam": "消化专科：腹部压痛/反跳痛等见查体。",
        "auxExamsOnArrival": "急诊血常规示贫血（示例）",
        "preArrivalImpression": "消化道出血待查",
        "arrivalPlanNote": "补液、抑酸、备血、评估内镜",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL 专指本例；教学虚构。上消化道出血为常见急症教学场景。"
      },
      "sourceNote": "无可靠公开 URL 专指本例；教学虚构。上消化道出血为常见急症教学场景。"
    },
    {
      "id": "gi_ulcer_01",
      "department": "gastroenterology",
      "title": "上腹痛",
      "sex": "male",
      "ageRange": [
        35,
        55
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "上腹痛",
      "initialComplexity": -30,
      "initialFace": "F2",
      "chiefComplaint": "「上腹隐痛，吃饭有时好有时加重。」",
      "medicalRecord": "中年，周期性上腹痛，可有反酸；无大量黑便休克。",
      "patientStatement": "「饿了更疼，夜里也会醒。」",
      "physicalExam": "T 36.6℃ P 78 次/分 R 16 次/分 BP 122/74 mmHg。上腹轻压痛，无腹膜刺激征。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -30,
        -26,
        -32
      ],
      "labelProgression": [
        "上腹痛",
        "消化性溃疡",
        "溃疡"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "可轻度贫血",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "hepatic",
          "result": "大致正常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "gas_stool",
          "result": "可阳性",
          "displayName": "粪便隐血试验（FOBT）",
          "timeCost": 15
        },
        {
          "id": "us_abd",
          "result": "排除胆胰急症粗筛",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "gu",
          "label": "消化性溃疡（胃溃疡倾向）",
          "correct": true,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "gerd",
          "label": "胃食管反流病",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "cholecystitis",
          "label": "胆囊炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "pancreatitis",
          "label": "胰腺炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "functional",
          "label": "功能性消化不良",
          "correct": false,
          "primaryDept": "gastroenterology"
        }
      ],
      "correctDiagnosisId": "gu",
      "correctDrugIds": [
        "omeprazole"
      ],
      "decoyDrugIds": [
        "ibuprofen",
        "dexamethasone"
      ],
      "correctDeviceIds": [
        "monitor_multi"
      ],
      "handoffTip": "抑酸；警惕穿孔与出血红旗。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "gi_ulcer_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "间断上腹痛 4 年，加重 1 周",
        "presentIllness": "慢性病程，秋冬好发，餐后上腹胀痛更明显，空腹可减轻。近 1 周劳累饮酒后加重。无黑便呕血。",
        "pastHistory": "甲肝史多年已愈；阑尾切除史",
        "allergyHistory": "磺胺过敏",
        "personalHistory": "吸烟 10 年",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "母亲冠心病",
        "physicalExam": "T 36.7℃ P 80 次/分 R 16 次/分 BP 110/70 mmHg。剑突下压痛，无反跳痛。",
        "specialtyExam": "消化：肠鸣音正常",
        "auxExamsOnArrival": "血常规正常；腹部超声肝胆胰脾肾未见异常",
        "preArrivalImpression": "上腹痛待查",
        "arrivalPlanNote": "建议胃镜与幽门螺杆菌检测；抑酸治疗【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自公开标准化病人「消化系统病例标准化病人——消化性溃疡」（重庆医科大学），已去标识"
      },
      "sourceNote": "改编自公开标准化病人「消化系统病例标准化病人——消化性溃疡」（重庆医科大学），已去标识"
    },
    {
      "id": "gi_variceal_bleed_01",
      "department": "gastroenterology",
      "title": "呕血黑便血压掉",
      "sex": "male",
      "ageRange": [
        40,
        70
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "呕血黑便血压掉",
      "initialComplexity": -94,
      "initialFace": "F7",
      "chiefComplaint": "「吐了一大盆血，眼前发黑。」",
      "medicalRecord": "肝硬化史。突发大量呕鲜血，伴黑便、冷汗，到院血压偏低、心率快。",
      "patientStatement": "「血是鲜红的，一阵阵发冷。」",
      "physicalExam": "T 36.5℃ P 120 次/分 R 22 次/分 BP 85/50 mmHg。面色苍白，腹部可见肝掌蜘蛛痣，肠鸣音活跃。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -94,
        -86,
        -55
      ],
      "labelProgression": [
        "呕血黑便血压掉",
        "静脉曲张破裂出血",
        "出血控制"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "血红蛋白下降",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "coag",
          "result": "凝血可异常",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        },
        {
          "id": "hepatic",
          "result": "肝功能异常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "gas_stool",
          "result": "隐血阳性",
          "displayName": "粪便隐血试验（FOBT）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "注意尿素氮可升高",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "abd_ct",
          "result": "肝硬化脾大倾向",
          "displayName": "腹部计算机断层扫描（腹部 CT）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "variceal_bleed",
          "label": "食管胃底静脉曲张破裂出血",
          "correct": true,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "pu_bleed",
          "label": "消化性溃疡出血",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "mallory",
          "label": "Mallory-Weiss 撕裂",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "hemoptysis",
          "label": "咯血误为呕血",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "epistaxis_swallow",
          "label": "鼻出血吞下",
          "correct": false,
          "primaryDept": "ent"
        }
      ],
      "correctDiagnosisId": "variceal_bleed",
      "correctDrugIds": [
        "octreotide",
        "pantoprazole_iv",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "aspirin",
        "heparin",
        "ibuprofen"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "endoscope_gastroscope",
        "blood_warmer"
      ],
      "handoffTip": "液体复苏+生长抑素，抗菌，紧急内镜。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "gi_variceal_bleed_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人及家属陈述",
        "chiefComplaintFormal": "呕鲜血伴黑便、晕厥倾向 3 小时",
        "presentIllness": "突发大量呕鲜血，随后黑朦冷汗，黑便。肝硬化病史。",
        "pastHistory": "乙肝/酒精性肝硬化（教学择一）",
        "allergyHistory": "否认",
        "personalHistory": "可有饮酒史",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "苍白、低血压、心动过速、慢性肝病体征",
        "specialtyExam": "消化：上消化道大出血休克评估",
        "auxExamsOnArrival": "血红蛋白下降（教学）",
        "preArrivalImpression": "上消化道出血伴休克待查",
        "arrivalPlanNote": "监护补液、药物降门脉压、准备急诊胃镜",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "gi_ibd_01",
      "department": "gastroenterology",
      "title": "青年慢性腹泻黏液脓血便",
      "sex": "female",
      "ageRange": [
        22,
        38
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "慢性黏液脓血便",
      "initialComplexity": -34,
      "initialFace": "F3",
      "chiefComplaint": "「反复左下腹隐痛伴黏液脓血便三个多月了，吃消炎药老不好，还瘦了十斤。」",
      "medicalRecord": "青年女性，持续黏液脓血便 3 月（每日 5–6 次），伴里急后重、低热及体重下降 5 kg；肠镜示直乙结肠弥漫充血水肿、血管纹理消失及多发浅溃疡，粪培养排感染。",
      "patientStatement": "「每天跑五六趟厕所，大便总带黏液和血丝，抗生素吃了两轮还是反复。」",
      "physicalExam": "T 37.5℃ P 88 次/分 R 17 次/分 BP 112/70 mmHg。轻度贫血貌，腹平软，左下腹轻压痛，无反跳痛及肌紧张，肠鸣音稍活跃。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -34,
        -22,
        -46
      ],
      "labelProgression": [
        "慢性黏液脓血便",
        "溃疡性结肠炎",
        "炎症活动加重"
      ],
      "exams": [
        {
          "id": "colonoscopy",
          "result": "直肠至乙状结肠黏膜弥漫充血水肿、颗粒感伴多发浅表溃疡及脓性渗出",
          "displayName": "结肠镜检查（肠镜）",
          "timeCost": 40
        },
        {
          "id": "cbc",
          "result": "Hb 102 g/L（慢性失血轻度贫血），WBC 9.8×10⁹/L",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "CRP 46 mg/L（明显升高，提示活动期炎症）",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "gas_stool",
          "result": "粪便隐血强阳性（+++），病原培养阴性",
          "displayName": "粪便隐血试验（FOBT）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ulcerative_colitis",
          "label": "溃疡性结肠炎（炎症性肠病活动期）",
          "correct": true,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "acute_ge_ibd",
          "label": "急性细菌性胃肠炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "colorectal_ca_ibd",
          "label": "结直肠恶性肿瘤",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "appendicitis_ibd",
          "label": "急性阑尾炎",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "gerd_ibd",
          "label": "胃食管反流病",
          "correct": false,
          "primaryDept": "gastroenterology"
        }
      ],
      "correctDiagnosisId": "ulcerative_colitis",
      "correctDrugIds": [
        "pred_tab",
        "azathioprine"
      ],
      "decoyDrugIds": [
        "loperamide",
        "ibuprofen"
      ],
      "correctDeviceIds": [],
      "handoffTip": "青年慢性黏液脓血便+结肠镜弥漫浅溃疡且排感染为典型溃疡性结肠炎；中重度活动期予糖皮质激素诱导缓解+硫唑嘌呤维持，禁用洛哌丁胺防中毒性巨结肠及 NSAIDs 诱发复发。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "gi_ibd_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复黏液脓血便伴左下腹痛、消瘦 3 月余",
        "presentIllness": "3 月余来反复解黏液脓血便每日 5–6 次，伴左下腹阵发性隐痛、便后略缓及午后低热，体重下降 5 kg。多次粪病原学检查阴性，外院口服抗菌药无效，结肠镜活检示隐窝脓肿及杯状细胞减少。",
        "pastHistory": "否认肺结核及肠结核病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "无特殊",
        "physicalExam": "T 37.5℃ P 88 次/分 BP 112/70 mmHg。轻度贫血貌，左下腹轻压痛，无反跳痛肌紧张。",
        "specialtyExam": "消化内科：典型活动期溃疡性结肠炎临床与内镜病理特征",
        "auxExamsOnArrival": "结肠镜示直乙结肠连续弥漫浅溃疡；CRP 46 mg/L，Hb 102 g/L，粪培养阴性",
        "preArrivalImpression": "溃疡性结肠炎（中度活动期）",
        "arrivalPlanNote": "予醋酸泼尼松诱导缓解并评估硫唑嘌呤免疫维持，忌用洛哌丁胺（防中毒性巨结肠）及 NSAIDs，建立 IBD 门诊长期随访【审】",
        "recordSignedBy": "消化内科门诊医师（系统）",
        "sourceNote": "改编自中华医学会《炎症性肠病诊断与治疗的共识意见》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自中华医学会《炎症性肠病诊断与治疗的共识意见》公开临床教学病例，已去标识"
    },
    {
      "id": "gi_age_01",
      "department": "gastroenterology",
      "title": "不洁饮食后呕吐腹泻",
      "sex": "female",
      "ageRange": [
        20,
        42
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "急性腹痛腹泻",
      "initialComplexity": -30,
      "initialFace": "F3",
      "chiefComplaint": "「昨晚吃了路边海鲜，半夜又吐又拉黏液便十来次，肚子一阵阵绞痛还发烧。」",
      "medicalRecord": "不洁饮食后急性起病 12 小时，脐周阵发性绞痛、发热 38.4℃、黏液水样泻 10 余次，伴口干乏力，血压尚稳。",
      "patientStatement": "「跑厕所跑得腿软，嘴唇干得起皮，拉出来的还带黏液。」",
      "physicalExam": "T 38.4℃ P 96 次/分 R 19 次/分 BP 106/68 mmHg。口唇略干，脐周轻压痛，无反跳痛及板状腹，肠鸣音活跃 7 次/分。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -30,
        -18,
        -44
      ],
      "labelProgression": [
        "急性腹痛腹泻",
        "急性细菌性胃肠炎",
        "脱水电解质紊乱"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "WBC 13.8×10⁹/L，中性粒细胞 84%（提示细菌感染）",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "血钾 3.4 mmol/L，轻度血液浓缩",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "crp",
          "result": "CRP 42 mg/L（升高）",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "gas_stool",
          "result": "粪隐血弱阳性，镜检见较多白细胞",
          "displayName": "粪便隐血试验（FOBT）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "acute_gastroenteritis",
          "label": "急性细菌性胃肠炎",
          "correct": true,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "appendicitis_ge",
          "label": "急性阑尾炎",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "ibd_flare",
          "label": "炎症性肠病（克罗恩病）",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "bowel_obstruction",
          "label": "急性机械性肠梗阻",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "dka_abd",
          "label": "糖尿病酮症酸中毒",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "acute_gastroenteritis",
      "correctDrugIds": [
        "smectite",
        "levofloxacin",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "loperamide",
        "pred_tab"
      ],
      "correctDeviceIds": [],
      "handoffTip": "发热+黏液脓血便+高白细胞支持细菌性胃肠炎：补液+蒙脱石散+敏感抗菌药，禁用洛哌丁胺强行止泻以免毒素滞留。",
      "deteriorationStep": -8,
      "deteriorationInterval": 50,
      "baseCaseId": "gi_age_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "不洁饮食后发热、腹痛、呕吐伴腹泻 12 小时",
        "presentIllness": "12 小时前聚餐进食生冷海鲜后突发脐周阵发性绞痛、恶心呕吐 3 次及黏液水样泻 10 余次，伴畏寒发热最高 38.4℃、口渴乏力，无右下腹固定压痛。",
        "pastHistory": "体健，否认慢性腹泻及 IBD 史",
        "allergyHistory": "否认喹诺酮类等药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "未婚；末次月经正常",
        "familyHistory": "同行 1 人亦有类似症状",
        "physicalExam": "T 38.4℃ P 96 次/分 BP 106/68 mmHg。口干，脐周轻压痛，无麦氏点压痛及反跳痛，肠鸣音活跃。",
        "specialtyExam": "消化内科：轻中度脱水，无腹膜炎体征",
        "auxExamsOnArrival": "WBC 13.8×10⁹/L，N 84%，CRP 42 mg/L，粪常规见白细胞，血钾 3.4 mmol/L",
        "preArrivalImpression": "急性细菌性胃肠炎伴轻度脱水",
        "arrivalPlanNote": "静脉补液纠正脱水、蒙脱石散保护肠黏膜，并予左氧氟沙星抗感染，禁盲目用洛哌丁胺止泻【审】",
        "recordSignedBy": "消化内科门诊医师（系统）",
        "sourceNote": "改编自《成人急性感染性腹泻诊疗专家共识》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《成人急性感染性腹泻诊疗专家共识》公开临床教学病例，已去标识"
    }
  ],
  "oncology": [
    {
      "id": "onc_fn_01",
      "department": "oncology",
      "title": "化疗后发热",
      "sex": "female",
      "ageRange": [
        40,
        70
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "粒缺发热",
      "initialComplexity": -84,
      "initialFace": "F6",
      "chiefComplaint": "「化疗后发烧了，嗓子也疼。」",
      "medicalRecord": "实体瘤或血液肿瘤化疗后。发热，局部症状可不明显。",
      "patientStatement": "「白细胞听说很低，我有点怕。」",
      "physicalExam": "体温≥38.0℃；可有口腔溃疡。",
      "faceProgression": [
        "F6",
        "F7",
        "F5"
      ],
      "complexityProgression": [
        -84,
        -90,
        -58
      ],
      "labelProgression": [
        "粒缺发热",
        "发热性中性粒细胞减少",
        "粒缺发热改善"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "中性粒细胞显著降低",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "可阴性",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "fn",
          "label": "发热性中性粒细胞减少",
          "correct": true,
          "primaryDept": "oncology"
        },
        {
          "id": "cold",
          "label": "普通感冒",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "drugfever",
          "label": "单纯药物热",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "tls",
          "label": "肿瘤溶解综合征",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "viral",
          "label": "病毒性上感",
          "correct": false,
          "primaryDept": "general_internal"
        }
      ],
      "correctDiagnosisId": "fn",
      "correctDrugIds": [
        "meropenem",
        "ceftriaxone"
      ],
      "decoyDrugIds": [
        "aspirin",
        "sertraline"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "isolation_kit",
        "infusion_pump"
      ],
      "handoffTip": "经验性广谱抗感染，保护性隔离。",
      "deteriorationStep": -12,
      "deteriorationInterval": 40,
      "baseCaseId": "onc_fn_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "抗肿瘤治疗后发热 1 天",
        "presentIllness": "化疗后出现发热，可伴乏力、口腔不适，局灶症状可不突出。",
        "pastHistory": "恶性肿瘤化疗史",
        "allergyHistory": "记录既往抗菌药物过敏",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育；已绝经约数年（教学设定）",
        "familyHistory": "无特殊",
        "physicalExam": "体温≥38.0℃；可有口腔溃疡；局灶感染征可不明显。",
        "specialtyExam": "肿瘤专科：浅表淋巴结与疼痛部位见查体。",
        "auxExamsOnArrival": "外院或门诊血常规示粒细胞缺乏（示例）",
        "preArrivalImpression": "化疗后发热，粒缺感染待排",
        "arrivalPlanNote": "急查血常规，经验性抗感染评估，隔离",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《病例分析：粒细胞减少性发热》，URL：https://tsu.tw/xiyi/case/48458.html。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《病例分析：粒细胞减少性发热》，URL：https://tsu.tw/xiyi/case/48458.html。已去标识，虚构教学用途。"
    },
    {
      "id": "onc_hypercalc_01",
      "department": "oncology",
      "title": "口渴便秘嗜睡",
      "sex": "male",
      "ageRange": [
        55,
        75
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "口渴便秘嗜睡",
      "initialComplexity": -70,
      "initialFace": "F6",
      "chiefComplaint": "「口特别渴，肚子胀，人昏沉。」",
      "medicalRecord": "肿瘤患者出现多饮、便秘、嗜睡；血钙升高。",
      "patientStatement": "「水喝不够，脑子糊。」",
      "physicalExam": "T 36.8℃ P 96 次/分 R 20 次/分 BP 110/68 mmHg。脱水貌，腹部胀气，神志可淡漠。",
      "faceProgression": [
        "F6",
        "F5",
        "F6"
      ],
      "complexityProgression": [
        -70,
        -64,
        -74
      ],
      "labelProgression": [
        "口渴便秘嗜睡",
        "高钙血症",
        "高钙"
      ],
      "exams": [
        {
          "id": "cmp",
          "result": "血钙显著升高",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "可有肾前性损伤",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "可异常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "正常或应激升高",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "ecg",
          "result": "可有短 QT",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "hypercalc_malig",
          "label": "恶性肿瘤相关高钙血症",
          "correct": true,
          "primaryDept": "oncology"
        },
        {
          "id": "di",
          "label": "尿崩症",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "hyperpara",
          "label": "原发性甲状旁腺功能亢进",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "opioid_ileus",
          "label": "阿片相关便秘",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "hyponatremia",
          "label": "低钠血症",
          "correct": false,
          "primaryDept": "general_internal"
        }
      ],
      "correctDiagnosisId": "hypercalc_malig",
      "correctDrugIds": [
        "ns_iv",
        "furosemide_iv"
      ],
      "decoyDrugIds": [
        "calcium_carbonate",
        "calcium_carbonate"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump"
      ],
      "handoffTip": "扩容为主；利尿与降钙药。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "onc_hypercalc_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "肿瘤患者嗜睡、多尿、便秘加重 3 天",
        "presentIllness": "已知恶性肿瘤。近 3 天嗜睡、烦渴多尿、便秘，急诊血钙显著升高（教学）。",
        "pastHistory": "恶性肿瘤",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "退休",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "不详",
        "physicalExam": "T 36.8℃ P 100 次/分 R 20 次/分 BP 110/70 mmHg。脱水貌，神志淡漠。",
        "specialtyExam": "无局灶神经体征",
        "auxExamsOnArrival": "血钙危急值；肾功能可异常",
        "preArrivalImpression": "电解质紊乱待查，高钙？",
        "arrivalPlanNote": "补液、降钙、专科协作【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "onc_pain_01",
      "department": "oncology",
      "title": "癌痛加重",
      "sex": "female",
      "ageRange": [
        50,
        70
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "癌痛加重",
      "initialComplexity": -40,
      "initialFace": "F4",
      "chiefComplaint": "「骨头转移那儿疼得睡不着。」",
      "medicalRecord": "已知晚期肿瘤骨转移，疼痛评分升高。",
      "patientStatement": "「止痛药不够用了。」",
      "physicalExam": "T 36.7℃ P 88 次/分 R 18 次/分 BP 128/78 mmHg。消瘦，局部骨压痛。",
      "faceProgression": [
        "F4",
        "F5",
        "F4"
      ],
      "complexityProgression": [
        -40,
        -46,
        -38
      ],
      "labelProgression": [
        "癌痛加重",
        "癌性疼痛",
        "疼痛控制"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "可贫血",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "renal",
          "result": "用药前评估",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "hepatic",
          "result": "用药前评估",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "注意钙",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "cxr",
          "result": "可有原发病变",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "cancer_pain",
          "label": "癌性疼痛",
          "correct": true,
          "primaryDept": "oncology"
        },
        {
          "id": "myofascial",
          "label": "肌筋膜疼痛",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "acute_abdomen",
          "label": "急腹症",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "urolith",
          "label": "尿路结石",
          "correct": false,
          "primaryDept": "urology"
        },
        {
          "id": "bone_infection",
          "label": "骨髓炎",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "cancer_pain",
      "correctDrugIds": [
        "oxycodone"
      ],
      "decoyDrugIds": [
        "ibuprofen"
      ],
      "correctDeviceIds": [
        "monitor_multi"
      ],
      "handoffTip": "阶梯镇痛；注意便秘与呼吸抑制。",
      "deteriorationStep": -8,
      "deteriorationInterval": 50,
      "baseCaseId": "onc_pain_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "肺癌骨转移后腰背痛加重 1 周",
        "presentIllness": "已知晚期肿瘤，骨转移相关疼痛评分升高，影响睡眠。无新发截瘫。",
        "pastHistory": "肺癌骨转移；既往化疗史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "退休",
        "maritalObstetricHistory": "已婚已育；已绝经（教学设定）",
        "familyHistory": "不详",
        "physicalExam": "T 36.7℃ P 88 次/分 R 18 次/分 BP 128/78 mmHg。消瘦，腰部压痛。",
        "specialtyExam": "肿瘤：浅表淋巴结可及",
        "auxExamsOnArrival": "近期影像示骨转移",
        "preArrivalImpression": "癌痛",
        "arrivalPlanNote": "按阶梯镇痛评估；注意便秘与呼吸抑制【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "onc_rectal_01",
      "department": "oncology",
      "title": "大便次数增多带血",
      "sex": "male",
      "ageRange": [
        50,
        70
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "大便次数增多带血",
      "initialComplexity": -36,
      "initialFace": "F3",
      "chiefComplaint": "「大便次数变多了，上面偶尔带点血。」",
      "medicalRecord": "中老年男性。约 1 个月来排便次数增多，大便软，表面偶有黏液或血。吸烟史 20 余年。",
      "patientStatement": "「就是次数多了，纸上偶尔有血，肚子也不怎么疼。」",
      "physicalExam": "T 36.5℃ P 78 次/分 R 16 次/分 BP 120/80 mmHg。腹平软无压痛。直肠指检可扪及溃疡性病变。",
      "faceProgression": [
        "F3",
        "F2",
        "F3"
      ],
      "complexityProgression": [
        -36,
        -32,
        -38
      ],
      "labelProgression": [
        "大便次数增多带血",
        "直肠肿瘤",
        "直肠癌待排"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "血红蛋白大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "gas_stool",
          "result": "可阳性",
          "displayName": "粪便隐血试验（FOBT）",
          "timeCost": 15
        },
        {
          "id": "us_abd",
          "result": "腹部未见明显异常",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        },
        {
          "id": "colonoscopy",
          "result": "直肠隆起溃疡性病变",
          "displayName": "结肠镜检查（肠镜）",
          "timeCost": 40
        },
        {
          "id": "abd_ct",
          "result": "分期评估",
          "displayName": "腹部计算机断层扫描（腹部 CT）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "rectal_ca",
          "label": "直肠肿瘤（直肠癌可能性大）",
          "correct": true,
          "primaryDept": "oncology"
        },
        {
          "id": "hemorrhoid",
          "label": "痔",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "rectal_adenoma",
          "label": "直肠腺瘤",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "uc",
          "label": "溃疡性结肠炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "intestinal_tb",
          "label": "肠结核",
          "correct": false,
          "primaryDept": "gastroenterology"
        }
      ],
      "correctDiagnosisId": "rectal_ca",
      "correctDrugIds": [],
      "decoyDrugIds": [
        "loperamide",
        "smectite"
      ],
      "correctDeviceIds": [],
      "handoffTip": "完善肠镜与病理，请外科评估；止泻药不能代替病因诊断。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "onc_rectal_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "排便次数增多伴大便带血 1 个月",
        "presentIllness": "约 1 个月前开始无明显诱因排便次数增加，由每日 1 次增至每日 2–4 次，逐渐加重。大便软，表面偶尔带少许黏液或血液，无里急后重、无排便不尽感。无腹痛、恶心、呕吐。精神食欲可，体重无明显改变。",
        "pastHistory": "多年前肺结核已治愈；阑尾切除史；无高血压、心脏病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "偶尔少量饮酒；吸烟 20 余年",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "父亲有高血压",
        "physicalExam": "T 36.5℃ P 78 次/分 R 16 次/分 BP 120/80 mmHg。无贫血貌，浅表淋巴结不大，腹平软，全腹无压痛。",
        "specialtyExam": "直肠指检：膝胸位 10–12 点、距肛缘约 7 cm 扪及隆起溃疡性病变，约 1 cm，质地中等，活动度好，指套染少许暗红色血性液体",
        "auxExamsOnArrival": "血常规大致正常；腹部超声未见明显异常",
        "preArrivalImpression": "便血待查（痔？肿瘤？）",
        "arrivalPlanNote": "完善粪便检查与肠镜，必要时病理与分期【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自重庆医科大学直肠癌标准化病人病例，已去标识"
      },
      "sourceNote": "改编自重庆医科大学直肠癌标准化病人病例，已去标识"
    },
    {
      "id": "onc_tls_01",
      "department": "oncology",
      "title": "化疗后心悸乏力",
      "sex": "male",
      "ageRange": [
        20,
        55
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "代谢紊乱",
      "initialComplexity": -90,
      "initialFace": "F7",
      "chiefComplaint": "「化完疗浑身没劲，心跳乱，尿还少。」",
      "medicalRecord": "高负荷血液肿瘤化疗后出现代谢紊乱与肾功能损害倾向。",
      "patientStatement": "「手发麻，心里扑通扑通。」",
      "physicalExam": "可有心律失常征象；尿量减少。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -90,
        -82,
        -50
      ],
      "labelProgression": [
        "代谢紊乱",
        "肿瘤溶解综合征",
        "TLS缓解"
      ],
      "exams": [
        {
          "id": "cmp",
          "result": "高钾、高磷、低钙",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "uric_acid",
          "result": "血尿酸显著升高",
          "displayName": "血尿酸（UA）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "肌酐升高",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "ecg",
          "result": "高钾改变",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "tls",
          "label": "肿瘤溶解综合征",
          "correct": true,
          "primaryDept": "oncology"
        },
        {
          "id": "fn",
          "label": "发热性中性粒细胞减少",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "aki",
          "label": "其他原因急性肾损伤",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "acs",
          "label": "急性冠脉综合征",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "aki2",
          "label": "其他原因急性肾损伤",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "tls",
      "correctDrugIds": [
        "ns_iv",
        "na_bicarb",
        "polystyrene_ca"
      ],
      "decoyDrugIds": [
        "magnesium_asp",
        "kcl_iv"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "hd_machine",
        "ecg_machine"
      ],
      "handoffTip": "禁补钾，严重电解质紊乱可需血透。",
      "deteriorationStep": -14,
      "deteriorationInterval": 30,
      "baseCaseId": "onc_tls_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "抗肿瘤治疗后乏力、心悸、少尿",
        "presentIllness": "化疗后迅速出现代谢紊乱与肾功能异常表现。",
        "pastHistory": "血液系统或高负荷肿瘤",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "可有心律失常征象；尿量减少。",
        "specialtyExam": "肿瘤专科：浅表淋巴结与疼痛部位见查体。",
        "auxExamsOnArrival": "急诊钾离子危急值（示例）",
        "preArrivalImpression": "化疗后代谢紊乱待查，肿瘤溶解？",
        "arrivalPlanNote": "心电监护，急查电解质与肾功能，肾内会诊评估",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "onc_cinv_01",
      "department": "oncology",
      "title": "化疗后剧烈恶心呕吐",
      "sex": "female",
      "ageRange": [
        45,
        65
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "化疗后呕吐",
      "initialComplexity": -32,
      "initialFace": "F3",
      "chiefComplaint": "「昨天刚做完顺铂方案化疗，一晚上吐了七八回，连水都咽不下去。」",
      "medicalRecord": "肺腺癌术后行含顺铂高致吐化疗第 2 天，剧烈恶心呕吐胃内容物 8 次，无腹痛停止排气排便，无发热。",
      "patientStatement": "「胃里翻江倒海，闻到一点饭味就干呕，实在撑不住了。」",
      "physicalExam": "T 36.6℃ P 88 次/分 R 18 次/分 BP 112/72 mmHg。神清，精神倦怠，口唇稍干，腹平软无压痛及肠型，肠鸣音正常。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -32,
        -20,
        -44
      ],
      "labelProgression": [
        "化疗后呕吐",
        "CINV 缓解中",
        "呕吐致脱水"
      ],
      "exams": [
        {
          "id": "cmp",
          "result": "血钾 3.5 mmol/L，血钠 136 mmol/L，暂未见严重电解质紊乱",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "WBC 5.4×10⁹/L，未见粒缺",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "axr",
          "result": "未见肠管扩张及气液平面（排除恶性肠梗阻）",
          "displayName": "腹部 X 线摄影（腹平片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "cinv",
          "label": "化疗相关性恶心呕吐（CINV）",
          "correct": true,
          "primaryDept": "oncology"
        },
        {
          "id": "mbo",
          "label": "恶性肠梗阻",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "tls_vom",
          "label": "肿瘤溶解综合征",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "brain_met_icp",
          "label": "脑转移致颅内压增高",
          "correct": false,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "acute_ge_onc",
          "label": "急性细菌性胃肠炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        }
      ],
      "correctDiagnosisId": "cinv",
      "correctDrugIds": [
        "ondansetron",
        "dexamethasone"
      ],
      "decoyDrugIds": [
        "loperamide",
        "ibuprofen"
      ],
      "correctDeviceIds": [],
      "handoffTip": "高致吐化疗方案后急性/延迟性 CINV 应规范联合 5-HT3 拮抗剂（昂丹司琼）与地塞米松止吐，并排除肠梗阻及脑转移。",
      "deteriorationStep": -7,
      "deteriorationInterval": 55,
      "baseCaseId": "onc_cinv_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "含顺铂方案化疗后频繁恶心呕吐 18 小时",
        "presentIllness": "患者肺腺癌术后第 1 周期辅助化疗（含顺铂），化疗结束后数小时起出现剧烈恶心、频繁呕吐胃内容物及胆汁 8 次，无法进食，无发热、无腹胀停止排气排便，无剧烈头痛。",
        "pastHistory": "肺腺癌术后 1 月；否认胃溃疡及糖尿病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.6℃ P 88 次/分 BP 112/72 mmHg。神清，口干，腹软无压痛，肠鸣音正常。",
        "specialtyExam": "肿瘤科：高致吐化疗相关急性/延迟性呕吐，无肠梗阻及颅高压体征",
        "auxExamsOnArrival": "腹平片排梗阻，电解质及血常规大致平稳",
        "preArrivalImpression": "化疗相关性恶心呕吐（CINV）",
        "arrivalPlanNote": "按 CSCO 止吐指南予静脉昂丹司琼联合地塞米松止吐，适当补液并评估后续周期三联预防方案【审】",
        "recordSignedBy": "肿瘤科门诊医师（系统）",
        "sourceNote": "改编自《CSCO 抗肿瘤治疗相关恶心呕吐预防和治疗指南》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《CSCO 抗肿瘤治疗相关恶心呕吐预防和治疗指南》公开临床教学病例，已去标识"
    },
    {
      "id": "onc_mbo_01",
      "department": "oncology",
      "title": "晚期肠癌腹胀呕吐停止排气",
      "sex": "male",
      "ageRange": [
        52,
        70
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "恶性肠梗阻",
      "initialComplexity": -64,
      "initialFace": "F5",
      "chiefComplaint": "「结肠癌腹膜转移后这两天肚子越胀越大，一阵阵绞痛、频繁呕吐，也不排气了。」",
      "medicalRecord": "晚期乙状结肠腺癌伴腹膜多发转移，近 2 天出现阵发性腹绞痛、腹胀膨隆、呕吐胃内容物及胆汁，停止排气排便，暂未见穿孔休克。",
      "patientStatement": "「肚子鼓得难受，刚喝口水就全吐出来，止痛贴也压不住一阵阵绞痛。」",
      "physicalExam": "T 36.6℃ P 98 次/分 R 20 次/分 BP 108/68 mmHg。腹部膨隆见肠型，左下腹压痛明显，无反跳痛及板状腹，肠鸣音亢进伴气过水声。",
      "faceProgression": [
        "F5",
        "F3",
        "F6"
      ],
      "complexityProgression": [
        -64,
        -44,
        -84
      ],
      "labelProgression": [
        "恶性肠梗阻",
        "梗阻症状缓解",
        "警惕穿孔绞窄"
      ],
      "exams": [
        {
          "id": "abd_ct",
          "result": "乙状结肠肿块伴腹膜转移致近端结小肠扩张积液及多发气液平面（MBO）",
          "displayName": "腹部计算机断层扫描（腹部 CT）",
          "timeCost": 30
        },
        {
          "id": "axr",
          "result": "立位腹平片见多个扩张肠袢及宽大气液平面",
          "displayName": "腹部 X 线摄影（腹平片）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "血钾 3.4 mmol/L，血氯略低，肾功轻度浓缩",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "WBC 10.6×10⁹/L，Hb 104 g/L",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "mbo",
          "label": "恶性肠梗阻（MBO）",
          "correct": true,
          "primaryDept": "oncology"
        },
        {
          "id": "cinv_mbo",
          "label": "单纯化疗相关性恶心呕吐",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "tls_mbo",
          "label": "肿瘤溶解综合征",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "acute_ge_mbo",
          "label": "急性胃肠炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "hypercalc_mbo",
          "label": "高钙血症致便秘",
          "correct": false,
          "primaryDept": "oncology"
        }
      ],
      "correctDiagnosisId": "mbo",
      "correctDrugIds": [
        "ns_iv",
        "octreotide",
        "dexamethasone"
      ],
      "decoyDrugIds": [
        "metoclopramide",
        "domperidone"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump"
      ],
      "handoffTip": "晚期肿瘤合并恶性肠梗阻首选保守姑息（禁食减压+补液+奥曲肽减少分泌+地塞米松消水肿），严禁胃复安/多潘立酮促动力以免穿孔，并请 MDT 评估支架/造口。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "onc_mbo_01",
      "canBecomeCritical": true,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚；病史由本人及家属陈述",
        "chiefComplaintFormal": "确诊乙状结肠癌伴转移，突发腹胀腹痛伴呕吐、停止排气排便 2 天",
        "presentIllness": "半月前确诊乙状结肠腺癌伴腹膜及肝多发转移（IV 期），2 天前起出现渐进性腹胀、阵发性腹部绞痛、频繁呕吐胆汁样胃内容物，停止排气排便，无高热寒战。",
        "pastHistory": "乙状结肠腺癌 IV 期；否认冠心病及糖尿病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.6℃ P 98 次/分 R 20 次/分 BP 108/68 mmHg。腹膨隆见肠型，左下腹压痛，无肌紧张反跳痛，肠鸣音亢进。",
        "specialtyExam": "肿瘤科：典型恶性机械性肠梗阻，暂未见肠穿孔及感染性休克",
        "auxExamsOnArrival": "腹部 CT 及立位腹平片证实恶性肠梗阻；血钾 3.4 mmol/L",
        "preArrivalImpression": "恶性肠梗阻（MBO，乙状结肠癌伴腹膜转移）",
        "arrivalPlanNote": "收治病房暂缓化疗；禁食胃肠减压、输液泵补液，予奥曲肽减少肠液分泌联合地塞米松减轻肠壁瘤周水肿，禁用促胃肠动力药并启动 MDT 会诊评估【审】",
        "recordSignedBy": "肿瘤科值班医师（系统）",
        "sourceNote": "改编自《CSCO 恶性肠梗阻多学科诊疗共识》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《CSCO 恶性肠梗阻多学科诊疗共识》公开临床教学病例，已去标识"
    }
  ],
  "immunology": [
    {
      "id": "imm_anca_01",
      "department": "immunology",
      "title": "发热咯血肾功能不全",
      "sex": "female",
      "ageRange": [
        45,
        75
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "肺肾综合征",
      "initialComplexity": -88,
      "initialFace": "F7",
      "chiefComplaint": "「发烧、咳血丝，化验说肾不好。」",
      "medicalRecord": "亚急性发热、乏力、咯血或呼吸困难，肌酐进行性升高。",
      "patientStatement": "「喘不上气，痰里有血。」",
      "physicalExam": "贫血貌；肺部啰音可有；血压可升高。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -88,
        -80,
        -55
      ],
      "labelProgression": [
        "肺肾综合征",
        "ANCA血管炎",
        "血管炎缓解"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "贫血",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "renal",
          "result": "肌酐升高",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "anca",
          "result": "ANCA 阳性",
          "displayName": "抗中性粒细胞胞质抗体（ANCA）",
          "timeCost": 30
        },
        {
          "id": "cxr",
          "result": "渗出改变",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "anca",
          "label": "ANCA相关血管炎（肺肾综合征倾向）",
          "correct": true,
          "primaryDept": "immunology"
        },
        {
          "id": "pna",
          "label": "重症肺炎",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "gbm",
          "label": "抗 GBM 病",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "chf",
          "label": "左心衰咯血",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "gbm2",
          "label": "抗 GBM 病",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "anca",
      "correctDrugIds": [
        "methylpred_iv",
        "meropenem"
      ],
      "decoyDrugIds": [
        "ns_iv",
        "aspirin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "ventilator_niv"
      ],
      "handoffTip": "与抗 GBM 鉴别，肾内/呼吸会诊。",
      "deteriorationStep": -14,
      "deteriorationInterval": 35,
      "baseCaseId": "imm_anca_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "发热、咯血伴肾功能异常",
        "presentIllness": "亚急性病程，全身症状后出现肺与肾受累表现。",
        "pastHistory": "可有鼻窦炎等",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育；已绝经约数年（教学设定）",
        "familyHistory": "无特殊",
        "physicalExam": "贫血貌；肺部啰音可有；血压可升高。",
        "specialtyExam": "风湿免疫专科：皮疹、关节、肺肾相关体征见查体。",
        "auxExamsOnArrival": "肌酐升高（示例）",
        "preArrivalImpression": "肺肾综合征待查",
        "arrivalPlanNote": "氧疗监护，完善 ANCA/抗 GBM，必要时请相关专科协助（接诊前不剧透会诊按钮）",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "imm_gout_01",
      "department": "immunology",
      "title": "足趾红肿热痛",
      "sex": "male",
      "ageRange": [
        60,
        75
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "足趾红肿热痛",
      "initialComplexity": -26,
      "initialFace": "F2",
      "chiefComplaint": "「大脚趾红肿热痛，碰都碰不得。」",
      "medicalRecord": "老年男性。饮酒后夜间出现左踝及左足第 1 跖趾关节红肿灼痛，已 7 天。",
      "patientStatement": "「被子一盖就疼醒。」",
      "physicalExam": "T 36.9℃ P 88 次/分 R 18 次/分 BP 136/84 mmHg。第一跖趾关节红肿触痛明显。",
      "faceProgression": [
        "F2",
        "F3",
        "F2"
      ],
      "complexityProgression": [
        -26,
        -32,
        -24
      ],
      "labelProgression": [
        "足趾红肿热痛",
        "急性痛风",
        "痛风"
      ],
      "exams": [
        {
          "id": "uric_acid",
          "result": "可升高",
          "displayName": "血尿酸（UA）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "白细胞可轻度升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "可升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "注意肾功能",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "用药前评估",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "gout",
          "label": "急性痛风性关节炎",
          "correct": true,
          "primaryDept": "immunology"
        },
        {
          "id": "septic_arthritis",
          "label": "化脓性关节炎",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "cellulitis",
          "label": "蜂窝织炎",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "trauma",
          "label": "外伤性关节炎",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "ra_flare",
          "label": "类风湿关节炎发作",
          "correct": false,
          "primaryDept": "immunology"
        }
      ],
      "correctDiagnosisId": "gout",
      "correctDrugIds": [
        "colchicine"
      ],
      "decoyDrugIds": [
        "allopurinol",
        "ibuprofen"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "急性期慎用降尿酸启动策略；秋水仙碱注意肾功能。",
      "deteriorationStep": -5,
      "deteriorationInterval": 60,
      "baseCaseId": "imm_gout_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "左踝关节、左足第 1 跖趾关节红肿灼痛 7 天",
        "presentIllness": "饮酒后夜间出现左足肿胀灼痛，累及左踝及左足第 1 跖趾关节，落地加重，夜间更甚，行走受限，已 7 天。",
        "pastHistory": "高尿酸血症；高血压",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "父亲痛风",
        "physicalExam": "T 37.2℃ P 88 次/分 R 18 次/分 BP 150/90 mmHg。左踝及左足第 1 跖趾关节红肿灼热，触痛明显。",
        "specialtyExam": "关节局部皮温高",
        "auxExamsOnArrival": "血尿酸可升高",
        "preArrivalImpression": "关节炎待查",
        "arrivalPlanNote": "休息、冷敷、抗炎镇痛；降尿酸时机评估【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自湖北中医药大学公开痛风性关节炎医案，已去标识"
      },
      "sourceNote": "改编自湖北中医药大学公开痛风性关节炎医案，已去标识"
    },
    {
      "id": "imm_lupus_crisis_01",
      "department": "immunology",
      "title": "发热皮疹呼吸困难危",
      "sex": "female",
      "ageRange": [
        18,
        40
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "发热皮疹呼吸困难危",
      "initialComplexity": -91,
      "initialFace": "F6",
      "chiefComplaint": "「发烧起疹子，喘不上气，关节也疼。」",
      "medicalRecord": "育龄女性。高热、面颊红斑、关节痛，到院呼吸困难、低氧，提示 SLE 重症活动并肺/胸膜或肺泡出血等危重受累。",
      "patientStatement": "「胸口闷，躺平更喘。」",
      "physicalExam": "T 39.0℃ P 110 次/分 R 26 次/分 BP 100/60 mmHg SpO2 90%。颧部红斑，双肺啰音可有，多关节压痛。",
      "faceProgression": [
        "F6",
        "F7",
        "F9"
      ],
      "complexityProgression": [
        -91,
        -84,
        -55
      ],
      "labelProgression": [
        "发热皮疹呼吸困难危",
        "SLE重症活动",
        "SLE缓解"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "可有白细胞/血小板降低或贫血",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "ana",
          "result": "ANA 阳性倾向",
          "displayName": "抗核抗体（ANA）",
          "timeCost": 30
        },
        {
          "id": "complement",
          "result": "C3/C4 降低倾向",
          "displayName": "补体（C3/C4）",
          "timeCost": 25
        },
        {
          "id": "cxr",
          "result": "渗出/胸腔积液倾向",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "可升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "renal",
          "result": "注意尿检与肌酐",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "ua",
          "result": "可有蛋白尿血尿",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "sle_crisis",
          "label": "系统性红斑狼疮重症活动（呼吸受累）",
          "correct": true,
          "primaryDept": "immunology"
        },
        {
          "id": "cap",
          "label": "重症社区获得性肺炎",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "sepsis",
          "label": "脓毒症",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "dermatomyositis",
          "label": "皮肌炎呼吸受累",
          "correct": false,
          "primaryDept": "immunology"
        },
        {
          "id": "drug_rash",
          "label": "重症药疹",
          "correct": false,
          "primaryDept": "dermatology"
        }
      ],
      "correctDiagnosisId": "sle_crisis",
      "correctDrugIds": [
        "methylpred_iv",
        "hydroxychloroquine",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "ibuprofen",
        "aspirin",
        "diclofenac"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "ventilator_niv"
      ],
      "handoffTip": "氧合支持+糖皮质激素冲击评估；避免肾毒性 NSAID。",
      "deteriorationStep": -15,
      "deteriorationInterval": 30,
      "baseCaseId": "imm_lupus_crisis_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "发热皮疹伴呼吸困难 5 天",
        "presentIllness": "高热、颧部红斑、关节痛，近 2 日呼吸困难加重，低氧。",
        "pastHistory": "可有光过敏/脱发史（教学）",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：大致规律；育龄，HCG 需排查（教学提示）",
        "familyHistory": "否认",
        "physicalExam": "高热、颧部红斑、低氧、关节压痛",
        "specialtyExam": "风湿免疫：SLEDAI 简化记录",
        "auxExamsOnArrival": "外院 ANA 阳性线索（教学）",
        "preArrivalImpression": "发热皮疹呼吸困难待查",
        "arrivalPlanNote": "吸氧监护、激素评估、感染与免疫并行排查",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "imm_ra_01",
      "department": "immunology",
      "title": "对称小关节肿痛",
      "sex": "female",
      "ageRange": [
        35,
        55
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "对称小关节肿痛",
      "initialComplexity": -34,
      "initialFace": "F3",
      "chiefComplaint": "「两边手指肿痛僵硬，晨起更重。」",
      "medicalRecord": "对称性小关节肿痛伴晨僵。",
      "patientStatement": "「早上得活动半天才能动。」",
      "physicalExam": "T 36.7℃ P 80 次/分 R 16 次/分 BP 124/76 mmHg。双手近端指间/掌指关节压痛肿胀。",
      "faceProgression": [
        "F3",
        "F4",
        "F3"
      ],
      "complexityProgression": [
        -34,
        -40,
        -30
      ],
      "labelProgression": [
        "对称小关节肿痛",
        "类风湿关节炎",
        "RA"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "可轻度贫血",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "hepatic",
          "result": "用药前",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "cxr",
          "result": "可大致正常",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ra",
          "label": "类风湿关节炎活动",
          "correct": true,
          "primaryDept": "immunology"
        },
        {
          "id": "oa",
          "label": "骨关节炎",
          "correct": false,
          "primaryDept": "immunology"
        },
        {
          "id": "sle",
          "label": "系统性红斑狼疮",
          "correct": false,
          "primaryDept": "immunology"
        },
        {
          "id": "viral_arth",
          "label": "病毒性关节炎",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "gout",
          "label": "痛风",
          "correct": false,
          "primaryDept": "immunology"
        }
      ],
      "correctDiagnosisId": "ra",
      "correctDrugIds": [
        "methotrexate",
        "pred_tab"
      ],
      "decoyDrugIds": [
        "colchicine",
        "allopurinol"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "DMARD 与激素。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "imm_ra_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "双手近端指间关节肿痛晨僵加重 1 月",
        "presentIllness": "对称性小关节肿痛，晨僵大于 1 小时，近 1 月加重。无严重系统受累。",
        "pastHistory": "类风湿关节炎病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "T 36.8℃ P 80 次/分 R 16 次/分 BP 124/76 mmHg。双手近端指间关节压痛肿胀。",
        "specialtyExam": "风湿：无严重雷诺现象",
        "auxExamsOnArrival": "类风湿因子/抗 CCP 可阳性（教学）",
        "preArrivalImpression": "关节痛待查",
        "arrivalPlanNote": "抗炎与改善病情抗风湿药评估【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "imm_sle_ln_01",
      "department": "immunology",
      "title": "面部红斑水肿",
      "sex": "female",
      "ageRange": [
        18,
        40
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "狼疮肾炎",
      "initialComplexity": -55,
      "initialFace": "F4",
      "chiefComplaint": "「脸红了，腿肿，尿泡沫多。」",
      "medicalRecord": "育龄期女性。面部蝶形红斑、光过敏、关节痛、水肿、尿检异常。",
      "patientStatement": "「晒完太阳脸更红，鞋子都穿不上。」",
      "physicalExam": "颧部红斑；下肢水肿；关节压痛可有。",
      "faceProgression": [
        "F4",
        "F5",
        "F3"
      ],
      "complexityProgression": [
        -55,
        -60,
        -40
      ],
      "labelProgression": [
        "狼疮肾炎",
        "SLE活动",
        "SLE缓解"
      ],
      "exams": [
        {
          "id": "ua",
          "result": "蛋白尿、血尿",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "cbc",
          "result": "三系轻度异常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "complement",
          "result": "C3/C4 降低",
          "displayName": "补体（C3/C4）",
          "timeCost": 25
        },
        {
          "id": "ana",
          "result": "ANA 阳性",
          "displayName": "抗核抗体（ANA）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "sle",
          "label": "系统性红斑狼疮活动（狼疮肾炎倾向）",
          "correct": true,
          "primaryDept": "immunology"
        },
        {
          "id": "cellulitis",
          "label": "颜面丹毒",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "ns",
          "label": "原发性肾病综合征",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "photo",
          "label": "单纯日光性皮炎",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "inf",
          "label": "感染相关发热皮疹",
          "correct": false,
          "primaryDept": "general_internal"
        }
      ],
      "correctDiagnosisId": "sle",
      "correctDrugIds": [
        "pred_tab",
        "hydroxychloroquine"
      ],
      "decoyDrugIds": [
        "aspirin",
        "metformin"
      ],
      "correctDeviceIds": [
        "bp_monitor",
        "monitor_multi"
      ],
      "handoffTip": "激素与羟氯喹，风湿/肾内协作。",
      "deteriorationStep": -10,
      "deteriorationInterval": 50,
      "baseCaseId": "imm_sle_ln_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "面部红斑伴水肿、尿检异常数周",
        "presentIllness": "皮疹、关节痛后出现水肿与泡沫尿。",
        "pastHistory": "可有反复口腔溃疡或脱发",
        "allergyHistory": "否认",
        "personalHistory": "育龄期",
        "maritalObstetricHistory": "已婚；月经史：初潮约 13 岁，周期 28–30 天，经期 4–5 天，量中，无痛经加重；末次月经约 2 周前（教学设定）",
        "familyHistory": "可询问自身免疫病家族史",
        "physicalExam": "颧部红斑；下肢水肿；关节压痛可有。",
        "specialtyExam": "皮肤与关节专科情况",
        "auxExamsOnArrival": "当地尿蛋白（+++）（加引号）",
        "preArrivalImpression": "结缔组织病待查，肾损害待排",
        "arrivalPlanNote": "完善免疫指标与尿检，风湿/肾内协作",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《男性狼疮性肾炎（人卫临床助手公开病例页）》，URL：https://ccdas.pmphai.com/appcase/toPcDetail?id=1782299727367241729&knowledgeLibPrefix=case&sessionId=。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《男性狼疮性肾炎（人卫临床助手公开病例页）》，URL：https://ccdas.pmphai.com/appcase/toPcDetail?id=1782299727367241729&knowledgeLibPrefix=case&sessionId=。已去标识，虚构教学用途。"
    },
    {
      "id": "imm_as_01",
      "department": "immunology",
      "title": "年轻男性夜间腰背痛晨僵",
      "sex": "male",
      "ageRange": [
        20,
        34
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "炎性下腰背痛",
      "initialComplexity": -24,
      "initialFace": "F2",
      "chiefComplaint": "「腰骶部半夜老疼醒，早上僵硬一个多小时，活动开了反而轻松点。」",
      "medicalRecord": "青年男性，反复下腰背及交替臀区痛 3 年，夜间痛及晨僵 >1 小时，活动后减轻、休息加重；HLA-B27 阳性，MRI 示双侧骶髂关节骨髓水肿。",
      "patientStatement": "「贴膏药按腰肌劳损治了两年不管用，越躺着越僵得厉害。」",
      "physicalExam": "T 36.6℃ P 74 次/分 R 16 次/分 BP 118/74 mmHg。双侧 4 字试验阳性，Schober 试验 3.5 cm（腰椎活动受限），枕墙距 4 cm。",
      "faceProgression": [
        "F2",
        "F1",
        "F3"
      ],
      "complexityProgression": [
        -24,
        -14,
        -34
      ],
      "labelProgression": [
        "炎性下腰背痛",
        "强直性脊柱炎",
        "脊柱炎活动"
      ],
      "exams": [
        {
          "id": "crp",
          "result": "CRP 36 mg/L（炎症活动升高）",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "mri",
          "result": "双侧骶髂关节面下明显骨髓水肿（活动性骶髂关节炎）",
          "displayName": "磁共振成像（MRI）",
          "timeCost": 30
        },
        {
          "id": "cbc",
          "result": "轻度正细胞性慢性病贫血，WBC 正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "renal",
          "result": "肝肾功能正常（NSAIDs 用药前基线）",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ankylosing_spondylitis",
          "label": "强直性脊柱炎（中轴型脊柱关节炎）",
          "correct": true,
          "primaryDept": "immunology"
        },
        {
          "id": "lumbar_disc",
          "label": "腰椎间盘突出症",
          "correct": false,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "gout_back",
          "label": "痛风性关节炎",
          "correct": false,
          "primaryDept": "immunology"
        },
        {
          "id": "ra_spine",
          "label": "类风湿关节炎",
          "correct": false,
          "primaryDept": "immunology"
        },
        {
          "id": "pyelo_back",
          "label": "慢性肾盂肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "ankylosing_spondylitis",
      "correctDrugIds": [
        "celecoxib"
      ],
      "decoyDrugIds": [
        "allopurinol",
        "amoxicillin"
      ],
      "correctDeviceIds": [],
      "handoffTip": "40 岁前隐匿起病、夜间痛、晨僵>30 分钟且活动缓解属典型炎性背痛；一线规律使用 NSAIDs（如塞来昔布）并坚持功能锻炼。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "imm_as_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复下腰背痛伴晨僵 3 年，加重 3 月",
        "presentIllness": "3 年前起无外伤诱因出现下腰部及臀部交替疼痛，后半夜痛醒明显，晨起僵硬超 1 小时，适度活动后缓解。外院查 HLA-B27 阳性，近 3 月双髋酸痛加重。",
        "pastHistory": "1 年前曾患急性虹膜睫状体炎 1 次",
        "allergyHistory": "否认磺胺及 NSAIDs 过敏",
        "personalHistory": "偶吸烟，已建议戒烟",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "叔父有强直性脊柱炎病史",
        "physicalExam": "T 36.6℃ P 74 次/分 BP 118/74 mmHg。双侧 4 字试验（+），Schober 试验（+），枕墙距 4 cm。",
        "specialtyExam": "风湿免疫：典型炎性背痛与中轴受限体征",
        "auxExamsOnArrival": "HLA-B27（+），CRP 36 mg/L，骶髂关节 MRI 示双侧活动性骨髓水肿",
        "preArrivalImpression": "强直性脊柱炎（活动期）",
        "arrivalPlanNote": "一线规律予塞来昔布抗炎止痛，指导戒烟及规律脊柱伸展康复训练；若 2 种 NSAIDs 规范治疗无效评估生物制剂【审】",
        "recordSignedBy": "风湿免疫科门诊医师（系统）",
        "sourceNote": "改编自《强直性脊柱炎诊疗规范》及 ASAS 分类标准公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《强直性脊柱炎诊疗规范》及 ASAS 分类标准公开临床教学病例，已去标识"
    },
    {
      "id": "imm_pss_01",
      "department": "immunology",
      "title": "口干眼干伴关节酸痛",
      "sex": "female",
      "ageRange": [
        38,
        56
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "口眼干燥待查",
      "initialComplexity": -26,
      "initialFace": "F2",
      "chiefComplaint": "「这两年嘴干得咽干饭必须配水，眼睛磨得像进沙子，还总觉得关节酸、腮帮子肿。」",
      "medicalRecord": "中年女性，口干、眼干 2 年，反复双侧腮腺轻肿，近 3 月伴双手小关节酸痛、多发猖獗龋；抗 SSA/SSB 阳性，Schirmer 试验阳性。",
      "patientStatement": "「夜里总得起来喝水，哭都快没眼泪，牙也一颗接一颗坏。」",
      "physicalExam": "T 36.6℃ P 76 次/分 R 16 次/分 BP 116/74 mmHg。口腔黏膜干燥、舌红少津、多发龋齿，双侧腮腺轻度无痛性肿大，双肺清。",
      "faceProgression": [
        "F2",
        "F1",
        "F3"
      ],
      "complexityProgression": [
        -26,
        -16,
        -36
      ],
      "labelProgression": [
        "口眼干燥待查",
        "原发性干燥综合征",
        "腺体外累及"
      ],
      "exams": [
        {
          "id": "ana",
          "result": "ANA 1:320（颗粒型），抗 SSA/SSB 抗体强阳性",
          "displayName": "抗核抗体（ANA）",
          "timeCost": 25
        },
        {
          "id": "cbc",
          "result": "WBC 3.3×10⁹/L（轻度白细胞减少），Hb、Plt 正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "ua",
          "result": "尿 pH 6.5，暂未见明显蛋白尿（筛查肾小管酸中毒）",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "血钾 3.7 mmol/L（筛查肾小管酸中毒低钾）",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "sjogren",
          "label": "原发性干燥综合征（pSS）",
          "correct": true,
          "primaryDept": "immunology"
        },
        {
          "id": "sle_dry",
          "label": "系统性红斑狼疮",
          "correct": false,
          "primaryDept": "immunology"
        },
        {
          "id": "dm_thirst",
          "label": "2 型糖尿病",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "cdi_dry",
          "label": "中枢性尿崩症",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "ra_dry",
          "label": "类风湿关节炎",
          "correct": false,
          "primaryDept": "immunology"
        }
      ],
      "correctDiagnosisId": "sjogren",
      "correctDrugIds": [
        "hydroxychloroquine"
      ],
      "decoyDrugIds": [
        "atropine_iv",
        "ibuprofen"
      ],
      "correctDeviceIds": [],
      "handoffTip": "口眼干燥+猖獗龋+抗 SSA/SSB 阳性支持原发性干燥综合征；腺体外轻度关节/白细胞受累选羟氯喹，禁抗胆碱药（阿托品）加重口干，筛查肾小管酸中毒及肺间质病变。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "imm_pss_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "口干、眼干 2 年，伴双手关节酸痛 3 月",
        "presentIllness": "2 年前起渐进性口干，进干食需水送服，伴眼干涩异物感及多发龋齿，双侧腮腺反复轻肿。近 3 月双手近端指间关节间断酸痛，无明显发热及咯血。",
        "pastHistory": "否认头颈部放疗史及丙肝病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.6℃ P 76 次/分 BP 116/74 mmHg。舌红少津，多发猖獗龋，双腮腺轻肿无压痛，心肺听诊正常。",
        "specialtyExam": "风湿免疫：Schirmer 试验双眼 <5 mm/5 min，符合 2016 ACR/EULAR 分类标准",
        "auxExamsOnArrival": "ANA 1:320，抗 SSA/SSB 强阳性，WBC 3.3×10⁹/L，血钾尿常规暂稳",
        "preArrivalImpression": "原发性干燥综合征（伴轻度腺体外受累）",
        "arrivalPlanNote": "局部人工泪液及口腔护理；予硫酸羟氯喹免疫调节改善关节与疲劳症状，忌用阿托品等抗胆碱药物，定期随访肺及肾小管功能【审】",
        "recordSignedBy": "风湿免疫科门诊医师（系统）",
        "sourceNote": "改编自《原发性干燥综合征诊疗规范》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《原发性干燥综合征诊疗规范》公开临床教学病例，已去标识"
    }
  ],
  "pulmonology": [
    {
      "id": "pulm_asthma_01",
      "department": "pulmonology",
      "title": "喘息气促",
      "sex": "female",
      "ageRange": [
        20,
        40
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "喘息气促",
      "initialComplexity": -50,
      "initialFace": "F4",
      "chiefComplaint": "「喘不上气，嗓子呼呼响。」",
      "medicalRecord": "发作性喘息气促，可有过敏史。",
      "patientStatement": "「喷雾剂不够用了。」",
      "physicalExam": "T 36.7℃ P 110 次/分 R 28 次/分 BP 130/80 mmHg。双肺弥漫哮鸣音。",
      "faceProgression": [
        "F4",
        "F5",
        "F3"
      ],
      "complexityProgression": [
        -50,
        -58,
        -40
      ],
      "labelProgression": [
        "喘息气促",
        "哮喘急性发作",
        "哮喘缓解"
      ],
      "exams": [
        {
          "id": "spo2",
          "result": "下降",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "abg",
          "result": "可有低氧",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        },
        {
          "id": "cbc",
          "result": "嗜酸可升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "可大致正常或过度充气",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        }
      ],
      "diagnosisOptions": [
        {
          "id": "asthma_ex",
          "label": "支气管哮喘急性发作",
          "correct": true,
          "primaryDept": "pulmonology"
        },
        {
          "id": "anaphylaxis",
          "label": "过敏性休克",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "foreign_body",
          "label": "气道异物",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "panic",
          "label": "惊恐发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "heart_asthma",
          "label": "心源性哮喘",
          "correct": false,
          "primaryDept": "cardiology"
        }
      ],
      "correctDiagnosisId": "asthma_ex",
      "correctDrugIds": [
        "albuterol",
        "budesonide_neb"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "metoprolol"
      ],
      "correctDeviceIds": [
        "nebulizer",
        "oxygen_therapy",
        "pulse_oximeter"
      ],
      "handoffTip": "雾化舒张+氧疗；评估危重征象。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "pulm_asthma_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "喘息气促 1 天",
        "presentIllness": "哮喘史。接触冷空气后喘息、胸闷、夜间加重。无高热。",
        "pastHistory": "支气管哮喘",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无吸烟",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "母亲过敏性鼻炎",
        "physicalExam": "T 36.7℃ P 110 次/分 R 28 次/分 BP 130/80 mmHg。双肺广泛哮鸣音。",
        "specialtyExam": "呼吸：可有辅助呼吸肌动用",
        "auxExamsOnArrival": "指脉氧下降（教学）",
        "preArrivalImpression": "喘息待查",
        "arrivalPlanNote": "氧疗、雾化支气管舒张剂与激素【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自标准化病人考站案例「支气管哮喘」（天山医学院公开页），已去标识"
      },
      "sourceNote": "改编自标准化病人考站案例「支气管哮喘」（天山医学院公开页），已去标识"
    },
    {
      "id": "pulm_cap_01",
      "department": "pulmonology",
      "title": "发热咳嗽咳痰",
      "sex": "male",
      "ageRange": [
        40,
        55
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "发热咳嗽",
      "initialComplexity": -45,
      "initialFace": "F4",
      "chiefComplaint": "「发烧咳嗽咳黄痰，胸口还刺痛。」",
      "medicalRecord": "淋雨受凉后发热、脓痰、胸痛；可有糖尿病基础。",
      "patientStatement": "「药吃了也不退烧，活动就喘。」",
      "physicalExam": "右上肺叩诊浊音，可闻管样呼吸音。",
      "faceProgression": [
        "F4",
        "F5",
        "F3"
      ],
      "complexityProgression": [
        -45,
        -55,
        -35
      ],
      "labelProgression": [
        "发热咳嗽",
        "肺炎",
        "肺炎好转"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "斑片状浸润影",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "cap",
          "label": "社区获得性肺炎",
          "correct": true,
          "primaryDept": "pulmonology"
        },
        {
          "id": "tb",
          "label": "肺结核",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "ca",
          "label": "肺癌",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "abs",
          "label": "肺脓肿",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "pe",
          "label": "肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "cap",
      "correctDrugIds": [
        "ceftriaxone",
        "azithromycin"
      ],
      "decoyDrugIds": [
        "oseltamivir",
        "acetylcysteine"
      ],
      "correctDeviceIds": [
        "oxygen_therapy",
        "monitor_multi"
      ],
      "handoffTip": "抗感染覆盖与氧合支持。",
      "deteriorationStep": -10,
      "deteriorationInterval": 50,
      "baseCaseId": "pulm_cap_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "发热咳嗽咳痰胸痛 4 天，加重伴气促 2 天",
        "presentIllness": "淋雨受凉后发热达 39℃，黄脓痰，右胸针刺样痛，近 2 日活动气促。有糖尿病史。",
        "pastHistory": "2 型糖尿病",
        "allergyHistory": "磺胺过敏",
        "personalHistory": "吸烟 20 年",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "母亲冠心病",
        "physicalExam": "T 38.0℃ P 95 次/分 R 24 次/分 BP 110/70 mmHg。右上肺叩浊，可闻管样呼吸音。",
        "specialtyExam": "呼吸：口唇无紫绀",
        "auxExamsOnArrival": "血常规白细胞升高；胸片右上肺斑片影",
        "preArrivalImpression": "发热咳嗽待查，肺炎？结核？",
        "arrivalPlanNote": "抗感染、祛痰、控制血糖；完善病原学【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自公开标准化病人「呼吸系统病例标准化病人——社区获得性肺炎」（重庆医科大学），已去标识"
      },
      "sourceNote": "改编自公开标准化病人「呼吸系统病例标准化病人——社区获得性肺炎」（重庆医科大学），已去标识"
    },
    {
      "id": "pulm_massive_pe_01",
      "department": "pulmonology",
      "title": "突发呼吸困难休克前",
      "sex": "female",
      "ageRange": [
        35,
        70
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "突发呼吸困难休克前",
      "initialComplexity": -95,
      "initialFace": "F7",
      "chiefComplaint": "「突然喘不上气，胸口疼，要晕倒。」",
      "medicalRecord": "突发呼吸困难、胸痛、晕厥倾向，到院低血压低氧，D-二聚体升高，提示大面积/高危肺栓塞。",
      "patientStatement": "「像被人掐住脖子，出冷汗。」",
      "physicalExam": "T 36.9℃ P 125 次/分 R 30 次/分 BP 80/50 mmHg SpO2 85%。颈静脉可怒张，双肺清。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -95,
        -86,
        -55
      ],
      "labelProgression": [
        "突发呼吸困难休克前",
        "大面积肺栓塞",
        "PE控制"
      ],
      "exams": [
        {
          "id": "d_dimer",
          "result": "显著升高",
          "displayName": "D-二聚体（D-dimer）",
          "timeCost": 20
        },
        {
          "id": "ctpa",
          "result": "肺动脉充盈缺损",
          "displayName": "计算机断层肺动脉造影（CTPA）",
          "timeCost": 30
        },
        {
          "id": "ecg",
          "result": "窦速，右心负荷改变",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "abg",
          "result": "低氧低碳酸血症",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        },
        {
          "id": "cbc",
          "result": "大致可",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "可无明显实变",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "massive_pe",
          "label": "急性高危肺栓塞",
          "correct": true,
          "primaryDept": "pulmonology"
        },
        {
          "id": "stemi",
          "label": "急性心肌梗死",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "pneumothorax",
          "label": "张力性气胸",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "anxiety",
          "label": "过度通气/惊恐",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "asthma",
          "label": "哮喘急性发作",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "massive_pe",
      "correctDrugIds": [
        "heparin",
        "ns_iv",
        "norepi_iv"
      ],
      "decoyDrugIds": [
        "tranexamic_acid",
        "aspirin",
        "albuterol"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "ventilator_niv"
      ],
      "handoffTip": "呼吸循环支持+抗凝；评估溶栓指征；禁止盲目止血药。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "pulm_massive_pe_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "突发呼吸困难胸痛伴晕厥倾向 2 小时",
        "presentIllness": "突发喘憋胸痛，冷汗黑矇，可有制动/术后/长途旅行等危险因素（教学）。",
        "pastHistory": "可有下肢静脉血栓或肿瘤史（教学）",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：大致规律（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "低血压、心动过速、严重低氧、肺清",
        "specialtyExam": "呼吸：高危 PE 评估",
        "auxExamsOnArrival": "D-二聚体升高；血气低氧（教学）",
        "preArrivalImpression": "急性呼吸困难伴休克待查",
        "arrivalPlanNote": "吸氧监护升压、抗凝、完善 CTPA",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "pulm_pe_01",
      "department": "pulmonology",
      "title": "突发胸痛气短",
      "sex": "male",
      "ageRange": [
        45,
        55
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "胸痛气短",
      "initialComplexity": -82,
      "initialFace": "F6",
      "chiefComplaint": "「突然胸痛，气短。」",
      "medicalRecord": "男 48 岁，膝关节置换术后第 5 天，长期卧床制动。",
      "patientStatement": "「深呼吸更痛，心里发慌。」",
      "physicalExam": "呼吸急促；心率快；血压可偏低；肺部呼吸音可。",
      "faceProgression": [
        "F6",
        "F7",
        "F9"
      ],
      "complexityProgression": [
        -82,
        -90,
        -58
      ],
      "labelProgression": [
        "胸痛气短",
        "肺栓塞",
        "PE改善"
      ],
      "exams": [
        {
          "id": "d_dimer",
          "result": "D-二聚体升高",
          "displayName": "D-二聚体（D-dimer）",
          "timeCost": 20
        },
        {
          "id": "ctpa",
          "result": "肺动脉充盈缺损",
          "displayName": "计算机断层肺动脉造影（CTPA）",
          "timeCost": 30
        },
        {
          "id": "ecg",
          "result": "窦速",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "pe",
          "label": "肺栓塞",
          "correct": true,
          "primaryDept": "pulmonology"
        },
        {
          "id": "mi",
          "label": "心肌梗死",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "pneumo",
          "label": "气胸",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "pna",
          "label": "肺炎",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "dissection",
          "label": "主动脉夹层",
          "correct": false,
          "primaryDept": "cardiology"
        }
      ],
      "correctDiagnosisId": "pe",
      "correctDrugIds": [
        "enoxaparin",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "tranexamic_acid",
        "aspirin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy"
      ],
      "handoffTip": "抗凝，勿盲目止血。",
      "deteriorationStep": -14,
      "deteriorationInterval": 35,
      "baseCaseId": "pulm_pe_01",
      "canBecomeCritical": true,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚",
        "chiefComplaintFormal": "突发胸痛、气短 3 小时",
        "presentIllness": "膝关节置换术后第 5 天，长期卧床。今日突发右侧胸痛，深吸气加重，伴气短、心悸，无咳大量鲜血。",
        "pastHistory": "近日骨科手术；否认肿瘤史",
        "allergyHistory": "否认",
        "personalHistory": "偶吸烟",
        "maritalObstetricHistory": "已婚",
        "familyHistory": "否认血栓家族史",
        "physicalExam": "呼吸急促；心率快；血压可偏低；肺部呼吸音可",
        "specialtyExam": "下肢可有肿胀（术侧）",
        "auxExamsOnArrival": "「D-二聚体升高；心电图窦速」",
        "preArrivalImpression": "胸痛气促待查（PE？ACS？气胸？）",
        "arrivalPlanNote": "吸氧监护，完善 CTPA 等评估，抗凝决策需明确诊断后",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "pulm_resp_failure_01",
      "baseCaseId": "pulm_resp_failure_01",
      "department": "pulmonology",
      "title": "严重气促伴发绀",
      "sex": "male",
      "ageRange": [
        60,
        78
      ],
      "critical": false,
      "canBecomeCritical": true,
      "needsAdmission": true,
      "initialLabel": "严重气促",
      "initialComplexity": -90,
      "initialFace": "F6",
      "chiefComplaint": "「喘不过气，嘴唇发紫。」",
      "medicalRecord": "男，COPD 多年。受凉后咳嗽咳痰加重，今日气促明显、口唇发紫、说话困难，家庭氧疗中。",
      "patientStatement": "「说话都喘，吸氧还是难受。」",
      "physicalExam": "喘息貌，发绀；辅助呼吸肌参与；双肺哮鸣音及湿啰音；意识尚清。",
      "faceProgression": [
        "F6",
        "F7",
        "F8"
      ],
      "complexityProgression": [
        -90,
        -95,
        -72
      ],
      "labelProgression": [
        "严重气促",
        "呼吸衰竭",
        "呼吸衰竭缓解"
      ],
      "exams": [
        {
          "id": "abg",
          "result": "提示呼吸衰竭"
        },
        {
          "id": "cxr",
          "result": "炎症或过度充气"
        },
        {
          "id": "spo2",
          "result": "血氧下降"
        }
      ],
      "diagnosisOptions": [
        {
          "id": "resp_failure",
          "label": "呼吸衰竭",
          "correct": true,
          "primaryDept": "pulmonology"
        },
        {
          "id": "hypervent",
          "label": "焦虑过度通气",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "chf",
          "label": "急性左心衰竭",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "metabolic_acid",
          "label": "代谢性酸中毒",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "pe",
          "label": "肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "resp_failure",
      "correctDrugIds": [
        "ceftriaxone"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "metformin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "ventilator_niv"
      ],
      "handoffTip": "氧疗与通气支持评估，监护生命体征，处理感染诱因。",
      "deteriorationStep": -14,
      "deteriorationInterval": 35,
      "criticalId": false,
      "sourceNote": "教学虚构；按呼吸衰竭公开教学要点去标识改编。",
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；家属协助",
        "chiefComplaintFormal": "严重气促伴发绀半天",
        "presentIllness": "COPD 多年，近期受凉后咳嗽咳痰加重，今日气促明显，口唇发紫，说话困难。家庭氧疗中。",
        "pastHistory": "COPD；慢性支气管炎；否认哮喘确诊",
        "allergyHistory": "否认",
        "personalHistory": "长期吸烟史 40 年",
        "maritalObstetricHistory": "已婚",
        "familyHistory": "否认",
        "physicalExam": "喘息貌，发绀；辅助呼吸肌参与；双肺哮鸣音/湿啰音；意识尚清",
        "specialtyExam": "呼吸专科：桶状胸",
        "auxExamsOnArrival": "「动脉血气提示呼吸衰竭；胸片炎症/过度充气」",
        "preArrivalImpression": "呼吸衰竭待查",
        "arrivalPlanNote": "氧疗与通气支持评估，心电监护，抗感染与解痉按后续医嘱",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      }
    },
    {
      "id": "pulm_status_asthmaticus_01",
      "department": "pulmonology",
      "title": "哮喘沉默肺危重",
      "sex": "male",
      "ageRange": [
        18,
        55
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "哮喘沉默肺危重",
      "initialComplexity": -93,
      "initialFace": "F7",
      "chiefComplaint": "「喘不过气，雾化也不管用了。」",
      "medicalRecord": "哮喘史。急性发作经反复吸入仍进行性加重，到院说话困难、大汗、低氧，听诊哮鸣可减弱。",
      "patientStatement": "「……（只能说单字）气……不够……」",
      "physicalExam": "端坐呼吸，大汗，P 130 次/分 R 32 次/分 SpO2 88% BP 140/80。辅助呼吸肌参与，哮鸣音可减弱。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -93,
        -85,
        -55
      ],
      "labelProgression": [
        "哮喘沉默肺危重",
        "危重哮喘",
        "哮喘缓解"
      ],
      "exams": [
        {
          "id": "spo2",
          "result": "显著降低",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "abg",
          "result": "低氧；PaCO2 可不降反升",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        },
        {
          "id": "cbc",
          "result": "可有嗜酸细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "过度充气，排除气胸",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "注意低钾",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "status_asthmaticus",
          "label": "支气管哮喘急性危重发作",
          "correct": true,
          "primaryDept": "pulmonology"
        },
        {
          "id": "anaphylaxis",
          "label": "过敏性休克",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "foreign_body",
          "label": "气道异物",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "heart_failure",
          "label": "心源性哮喘",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "vocal_cord",
          "label": "声带功能障碍",
          "correct": false,
          "primaryDept": "ent"
        }
      ],
      "correctDiagnosisId": "status_asthmaticus",
      "correctDrugIds": [
        "albuterol",
        "ipratropium",
        "methylpred_iv",
        "mag_sulfate"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "metoprolol",
        "bisoprolol"
      ],
      "correctDeviceIds": [
        "nebulizer",
        "oxygen_therapy",
        "monitor_multi",
        "ventilator_niv"
      ],
      "handoffTip": "持续雾化+全身激素；评估无创/有创通气；禁用吗啡和负性肌力药。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "pulm_status_asthmaticus_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人及家属陈述",
        "chiefComplaintFormal": "哮喘发作加重伴说话困难 6 小时",
        "presentIllness": "哮喘急性发作，反复吸入短效支气管舒张剂效果差，出现说话困难、大汗低氧。",
        "pastHistory": "支气管哮喘；可有过敏性鼻炎",
        "allergyHistory": "可有药物/吸入过敏（教学）",
        "personalHistory": "无吸烟或已戒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "可有过敏体质家族史",
        "physicalExam": "危重哮喘征象：辅助呼吸肌、低氧、哮鸣减弱",
        "specialtyExam": "呼吸：危重发作分级",
        "auxExamsOnArrival": "SpO2 显著降低",
        "preArrivalImpression": "喘息呼吸困难急性加重待查",
        "arrivalPlanNote": "氧疗雾化激素、监护、准备通气支持",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "pulm_copd_stable_01",
      "department": "pulmonology",
      "title": "长期吸烟慢性咳嗽气短",
      "sex": "male",
      "ageRange": [
        58,
        72
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "慢性咳喘气短",
      "initialComplexity": -30,
      "initialFace": "F2",
      "chiefComplaint": "「抽了四十年烟，咳嗽白黏痰十来年了，近来爬两层楼就气不够用。」",
      "medicalRecord": "重度吸烟史 40 年，反复冬春季咳嗽咳白黏痰 15 年、活动后气促 3 年；目前无发热脓痰，处于稳定期；肺功能示 FEV1/FVC <0.70。",
      "patientStatement": "「平时老痰多气短，干点家务就得歇歇，今天想来开点长期吸的药。」",
      "physicalExam": "T 36.5℃ P 80 次/分 R 19 次/分 BP 132/80 mmHg。桶状胸，双肺叩诊过清音，呼吸音稍减弱，呼气相略延长，未闻及明显湿啰音，SpO2 95%。",
      "faceProgression": [
        "F2",
        "F1",
        "F3"
      ],
      "complexityProgression": [
        -30,
        -18,
        -40
      ],
      "labelProgression": [
        "慢性咳喘气短",
        "COPD 稳定期",
        "气流受限加重"
      ],
      "exams": [
        {
          "id": "spo2",
          "result": "静息指脉氧 SpO2 95%（无急性呼衰）",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "cxr",
          "result": "双肺透亮度增高，肋间隙增宽，膈肌低平（肺气肿征）",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "chest_ct",
          "result": "双肺弥漫性肺气肿改变，未见占位及急性实变",
          "displayName": "胸部计算机断层扫描（胸部 CT）",
          "timeCost": 30
        },
        {
          "id": "cbc",
          "result": "WBC 7.4×10⁹/L，嗜酸性粒细胞轻度偏高 4.2%",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "copd_stable",
          "label": "慢性阻塞性肺疾病（COPD 稳定期）",
          "correct": true,
          "primaryDept": "pulmonology"
        },
        {
          "id": "asthma_acute",
          "label": "支气管哮喘急性重度发作",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "cap_pulm",
          "label": "社区获得性肺炎",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "hf_dyspnea",
          "label": "慢性左心衰竭",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "tb_chronic",
          "label": "活动性肺结核",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "copd_stable",
      "correctDrugIds": [
        "tiotropium",
        "budesonide"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "metoprolol"
      ],
      "correctDeviceIds": [],
      "handoffTip": "COPD 稳定期以长期吸入支气管舒张剂/ICS-LABA（噻托溴铵、布地奈德福莫特罗）+戒烟+肺康复为核心，禁用吗啡抑制呼吸。",
      "deteriorationStep": -7,
      "deteriorationInterval": 60,
      "baseCaseId": "pulm_copd_stable_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复咳嗽、咳痰 15 年，活动后气短 3 年",
        "presentIllness": "15 年来冬春季反复咳嗽咳白黏痰，近 3 年渐进性劳力性气短，上二楼即需停歇。目前无高热、黄脓痰及静息呼吸困难，处于慢阻肺稳定期门诊随访。",
        "pastHistory": "慢性支气管炎史 15 年；否认哮喘童年史及心衰史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "吸烟 40 年，每日 20 支，近期开始戒烟",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.5℃ P 80 次/分 R 19 次/分 BP 132/80 mmHg。桶状胸，叩诊过清音，呼气相延长，双肺无湿啰音。",
        "specialtyExam": "呼吸内科：肺功能示吸入支气管舒张剂后 FEV1/FVC 0.62，FEV1 占预计值 58%（GOLD 2 级）",
        "auxExamsOnArrival": "SpO2 95%，胸片及胸部 CT 示肺气肿改变，血常规无急性感染征象",
        "preArrivalImpression": "慢性阻塞性肺疾病（稳定期，GOLD 2 级）",
        "arrivalPlanNote": "强化戒烟、缩唇腹式呼吸肺康复及疫苗接种；予噻托溴铵联合布地奈德福莫特罗长期规范吸入，忌用吗啡类镇静呼吸抑制药【审】",
        "recordSignedBy": "呼吸内科门诊医师（系统）",
        "sourceNote": "改编自《慢性阻塞性肺疾病诊治指南（GOLD/中华医学会）》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《慢性阻塞性肺疾病诊治指南（GOLD/中华医学会）》公开临床教学病例，已去标识"
    },
    {
      "id": "pulm_tb_01",
      "department": "pulmonology",
      "title": "午后低热盗汗咳嗽咯血丝",
      "sex": "male",
      "ageRange": [
        24,
        48
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "低热盗汗咳血丝",
      "initialComplexity": -36,
      "initialFace": "F3",
      "chiefComplaint": "「咳嗽快两个月了，每天下午低烧、半夜出虚汗，最近痰里还带血丝。」",
      "medicalRecord": "咳嗽咳痰 7 周，午后潮热 37.8℃、夜间盗汗、体重下降 4 kg，近 3 天痰中带少许血丝，常规抗生素治疗无效；胸片示右上肺斑片及小空洞影。",
      "patientStatement": "「吃了两周消炎药老不好，人瘦了一圈，早上咳出一口带血丝的痰吓坏了。」",
      "physicalExam": "T 37.7℃ P 84 次/分 R 18 次/分 BP 114/70 mmHg。体型偏瘦，右上肺呼吸音稍粗糙，偶闻细湿啰音，余肺清，SpO2 98%。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -36,
        -24,
        -48
      ],
      "labelProgression": [
        "低热盗汗咳血丝",
        "活动性肺结核",
        "结核进展"
      ],
      "exams": [
        {
          "id": "cxr",
          "result": "右上肺尖后段斑片渗出、纤维条索伴薄壁小空洞影",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "chest_ct",
          "result": "右上叶树芽征、结节渗出及小空洞（典型继发型肺结核表现）",
          "displayName": "胸部计算机断层扫描（胸部 CT）",
          "timeCost": 30
        },
        {
          "id": "culture_sputum",
          "result": "痰涂片抗酸染色阳性（++），结核分枝杆菌培养送检",
          "displayName": "痰培养（痰培养）",
          "timeCost": 30
        },
        {
          "id": "hepatic",
          "result": "肝功能正常（抗结核用药前基线）",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "pulmonary_tb",
          "label": "活动性继发型肺结核",
          "correct": true,
          "primaryDept": "pulmonology"
        },
        {
          "id": "cap_subacute",
          "label": "社区获得性细菌性肺炎",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "lung_cancer",
          "label": "原发性支气管肺癌",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "bronchiectasis_tb",
          "label": "单纯支气管扩张",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "copd_tb",
          "label": "慢性阻塞性肺疾病",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "pulmonary_tb",
      "correctDrugIds": [
        "isoniazid",
        "rifampicin"
      ],
      "decoyDrugIds": [
        "pred_tab",
        "amoxicillin"
      ],
      "correctDeviceIds": [],
      "handoffTip": "咳嗽>2周伴午后低热盗汗及右上肺树芽/空洞高度提示肺结核；严格早期联合规范抗结核（异烟肼+利福平等）并呼吸道隔离、监测肝功，禁单用激素。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "pulm_tb_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "咳嗽、咳痰伴午后低热盗汗 7 周，痰中带血 3 天",
        "presentIllness": "7 周前起慢性咳嗽咳少量白黏痰，伴每日午后低热（37.6–38.0℃）、夜间盗汗、乏力及体重减轻 4 kg。外院口服普通抗菌药无效，近 3 天痰中带少量血丝。",
        "pastHistory": "否认糖尿病及免疫抑制剂使用史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "居住集体宿舍，已提醒佩戴口罩与通风隔离",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "否认明确肿瘤家族史",
        "physicalExam": "T 37.7℃ P 84 次/分 R 18 次/分 BP 114/70 mmHg。消瘦，右上肺呼吸音粗糙闻及少许细湿啰音。",
        "specialtyExam": "呼吸内科：典型结核中毒症状，痰找抗酸杆菌阳性",
        "auxExamsOnArrival": "胸部 CT 示右上叶树芽征及小空洞，痰抗酸染色（++），基线肝功正常",
        "preArrivalImpression": "活动性继发型肺结核（涂阳，初治）",
        "arrivalPlanNote": "立即落实呼吸道隔离与传染病上报；启动异烟肼+利福平等联合规范抗结核治疗，定期监测肝功能，禁盲目单用糖皮质激素【审】",
        "recordSignedBy": "呼吸内科门诊医师（系统）",
        "sourceNote": "改编自《肺结核基层诊疗指南》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《肺结核基层诊疗指南》公开临床教学病例，已去标识"
    }
  ],
  "ent": [
    {
      "id": "ent_airway_01",
      "department": "ent",
      "title": "吸气性呼吸困难",
      "sex": "male",
      "ageRange": [
        20,
        60
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "喉梗阻",
      "initialComplexity": -94,
      "initialFace": "F7",
      "chiefComplaint": "「吸不上气，脖子发紧。」",
      "medicalRecord": "进行性呼吸困难、吸气三凹征、声音嘶哑或喘鸣。",
      "patientStatement": "「像有人掐着脖子……」",
      "physicalExam": "吸气性喘鸣；三凹征；血氧下降。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -94,
        -84,
        -50
      ],
      "labelProgression": [
        "喉梗阻",
        "上气道梗阻",
        "梗阻解除"
      ],
      "exams": [
        {
          "id": "spo2",
          "result": "血氧下降",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "abg",
          "result": "低氧/高碳酸",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        },
        {
          "id": "neck_ct",
          "result": "气道评估",
          "displayName": "颈部计算机断层扫描（颈部 CT）",
          "timeCost": 25
        }
      ],
      "diagnosisOptions": [
        {
          "id": "laryngeal",
          "label": "急性喉梗阻（上气道梗阻）",
          "correct": true,
          "primaryDept": "ent"
        },
        {
          "id": "asthma",
          "label": "哮喘急性发作",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "panic",
          "label": "惊恐发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "acs",
          "label": "急性冠脉综合征",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "asthma2",
          "label": "哮喘急性发作",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "laryngeal",
      "correctDrugIds": [
        "adrenaline_im",
        "hydrocortisone_iv"
      ],
      "decoyDrugIds": [
        "albuterol",
        "morphine_inj"
      ],
      "correctDeviceIds": [
        "oxygen_therapy",
        "laryngoscope",
        "suction",
        "monitor_multi"
      ],
      "handoffTip": "开放气道优先，急救会诊。",
      "deteriorationStep": -14,
      "deteriorationInterval": 30,
      "baseCaseId": "ent_airway_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "进行性呼吸困难伴吸气性喘鸣",
        "presentIllness": "短时内加重的吸气困难，可有声嘶、流涎。",
        "pastHistory": "可有过敏或上感",
        "allergyHistory": "重点询问",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "吸气性喘鸣；三凹征；血氧下降；说话费力。",
        "specialtyExam": "喉部视诊/纤维喉镜（简化，可标需专科）",
        "auxExamsOnArrival": "指脉氧降低（示例）",
        "preArrivalImpression": "呼吸困难待查（上气道梗阻？哮喘？）",
        "arrivalPlanNote": "保持气道，吸氧，准备插管/切开评估",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "ent_epiglottitis_01",
      "department": "ent",
      "title": "咽痛流涎喘鸣危",
      "sex": "male",
      "ageRange": [
        25,
        60
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "咽痛流涎喘鸣危",
      "initialComplexity": -96,
      "initialFace": "F7",
      "chiefComplaint": "「嗓子疼得咽不下去，口水往外流，喘气有声音。」",
      "medicalRecord": "急性剧烈咽痛、流涎、发音含糊，到院吸气性喘鸣与端坐，提示会厌肿胀致上气道梗阻风险。",
      "patientStatement": "「别让我躺下……喘不上……」",
      "physicalExam": "端坐前倾，流涎，吸气性喘鸣，T 38.8℃ P 110 次/分 R 28 次/分 SpO2 91%。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -96,
        -86,
        -55
      ],
      "labelProgression": [
        "咽痛流涎喘鸣危",
        "急性会厌炎",
        "会厌炎控制"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "spo2",
          "result": "降低",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "neck_ct",
          "result": "会厌肿胀倾向",
          "displayName": "颈部计算机断层扫描（颈部 CT）",
          "timeCost": 25
        },
        {
          "id": "cxr",
          "result": "排除下呼吸道病变",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "epiglottitis",
          "label": "急性会厌炎（气道威胁）",
          "correct": true,
          "primaryDept": "ent"
        },
        {
          "id": "peritonsillar",
          "label": "扁桃体周围脓肿",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "croup",
          "label": "喉气管支气管炎",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "foreign_body",
          "label": "气道异物",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "angina_ludwig",
          "label": "口底蜂窝织炎",
          "correct": false,
          "primaryDept": "ent"
        }
      ],
      "correctDiagnosisId": "epiglottitis",
      "correctDrugIds": [
        "ceftriaxone",
        "methylpred_iv",
        "adrenaline_im"
      ],
      "decoyDrugIds": [
        "aspirin",
        "morphine_inj",
        "clopidogrel"
      ],
      "correctDeviceIds": [
        "oxygen_therapy",
        "monitor_multi",
        "laryngoscope",
        "suction"
      ],
      "handoffTip": "气道优先，避免强行压舌刺激；准备困难气道。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "ent_epiglottitis_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "剧烈咽痛伴流涎、呼吸困难 12 小时",
        "presentIllness": "咽痛迅速加重，无法吞咽唾液，出现喘鸣与端坐呼吸。",
        "pastHistory": "否认；可有近期上感",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "流涎、喘鸣、低氧、中毒面容",
        "specialtyExam": "耳鼻喉：上气道威胁评估（谨慎查体）",
        "auxExamsOnArrival": "SpO2 降低；影像延后至气道稳定",
        "preArrivalImpression": "急性咽痛伴呼吸困难待查（上气道？）",
        "arrivalPlanNote": "保持端坐吸氧、准备气道、抗菌激素",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "ent_epistaxis_01",
      "department": "ent",
      "title": "鼻出血不止",
      "sex": "male",
      "ageRange": [
        35,
        70
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "鼻衄",
      "initialComplexity": -36,
      "initialFace": "F3",
      "chiefComplaint": "「鼻子止不住地流血。」",
      "medicalRecord": "可有高血压。单侧或双侧鼻腔出血。",
      "patientStatement": "「捏了半天还是滴，嘴里全是血腥味。」",
      "physicalExam": "血压可升高；鼻腔可见活动性出血点。",
      "faceProgression": [
        "F3",
        "F2",
        "F2"
      ],
      "complexityProgression": [
        -36,
        -28,
        -24
      ],
      "labelProgression": [
        "鼻衄",
        "鼻出血",
        "鼻衄止血"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "血红蛋白可下降",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "bp",
          "result": "血压升高",
          "displayName": "血压测量（BP）",
          "timeCost": 5
        },
        {
          "id": "coag",
          "result": "大致正常",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "epistaxis",
          "label": "鼻出血（鼻衄）",
          "correct": true,
          "primaryDept": "ent"
        },
        {
          "id": "ugib",
          "label": "上消化道出血",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "hemopt",
          "label": "咯血",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "itp",
          "label": "免疫性血小板减少症",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "coag",
          "label": "凝血功能障碍",
          "correct": false,
          "primaryDept": "hematology"
        }
      ],
      "correctDiagnosisId": "epistaxis",
      "correctDrugIds": [
        "amlodipine",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "aspirin",
        "heparin"
      ],
      "correctDeviceIds": [
        "ent_pack",
        "bp_monitor",
        "suction"
      ],
      "handoffTip": "禁抗栓，填塞止血优先。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "ent_epistaxis_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "双侧或单侧鼻出血 1 小时",
        "presentIllness": "突发鼻出血，填压后仍渗血，可有咽下血液。",
        "pastHistory": "高血压史可有",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "血压可升高；鼻腔可见活动性出血点或凝血块。",
        "specialtyExam": "前鼻镜所见（简化）",
        "auxExamsOnArrival": "暂缺",
        "preArrivalImpression": "鼻出血，病因待查",
        "arrivalPlanNote": "鼻腔止血，控制血压，完善血常规凝血",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《耳鼻咽喉头颈外科学 PBL：鼻出血相关教学案例》，URL：https://tsu.tw/xiyi/case/30675.html。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《耳鼻咽喉头颈外科学 PBL：鼻出血相关教学案例》，URL：https://tsu.tw/xiyi/case/30675.html。已去标识，虚构教学用途。"
    },
    {
      "id": "ent_otitis_01",
      "department": "ent",
      "title": "耳痛流涕",
      "sex": "female",
      "ageRange": [
        20,
        40
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "耳痛流涕",
      "initialComplexity": -18,
      "initialFace": "F2",
      "chiefComplaint": "「耳朵剧痛，最近感冒刚好。」",
      "medicalRecord": "上感后耳痛，可有听力下降。",
      "patientStatement": "「一碰耳朵就疼。」",
      "physicalExam": "T 37.5℃ P 84 次/分 R 16 次/分 BP 116/70 mmHg。鼓膜充血膨隆。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -18,
        -14,
        -20
      ],
      "labelProgression": [
        "耳痛流涕",
        "急性中耳炎",
        "中耳炎"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "可轻度升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "可升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "spo2",
          "result": "正常",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "aom",
          "label": "急性中耳炎",
          "correct": true,
          "primaryDept": "ent"
        },
        {
          "id": "otitis_ext",
          "label": "外耳道炎",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "tmj",
          "label": "颞下颌关节痛",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "dental",
          "label": "牙痛放射",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "migraine",
          "label": "偏头痛",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "aom",
      "correctDrugIds": [
        "amoxicillin_clav"
      ],
      "decoyDrugIds": [
        "ibuprofen",
        "oseltamivir"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "抗感染与止痛。",
      "deteriorationStep": -3,
      "deteriorationInterval": 60,
      "baseCaseId": "ent_otitis_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "右耳痛伴发热 1 天",
        "presentIllness": "上感后右耳跳痛，听力下降感，发热。无眩晕、无面瘫。",
        "pastHistory": "近期上呼吸道感染",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "职员",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "T 37.8℃ P 88 次/分 R 18 次/分 BP 120/76 mmHg。鼓膜充血膨隆（教学描述）。",
        "specialtyExam": "耳科：外耳道无疖肿",
        "auxExamsOnArrival": "无必须急诊化验",
        "preArrivalImpression": "耳痛待查",
        "arrivalPlanNote": "抗感染止痛；必要时随访",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "ent_tonsillitis_01",
      "department": "ent",
      "title": "咽痛发热",
      "sex": "male",
      "ageRange": [
        15,
        30
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "咽痛发热",
      "initialComplexity": -20,
      "initialFace": "F2",
      "chiefComplaint": "「嗓子疼得吞咽都难，还发烧。」",
      "medicalRecord": "急性咽痛发热，扁桃体红肿可有脓点。",
      "patientStatement": "「水都咽不下去。」",
      "physicalExam": "T 38.2℃ P 96 次/分 R 18 次/分 BP 118/70 mmHg。咽充血，扁桃体肿大可有渗出。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -20,
        -16,
        -22
      ],
      "labelProgression": [
        "咽痛发热",
        "急性扁桃体炎",
        "扁桃体炎"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "可升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "spo2",
          "result": "正常",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "cxr",
          "result": "大致正常",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "tonsillitis",
          "label": "急性扁桃体炎",
          "correct": true,
          "primaryDept": "ent"
        },
        {
          "id": "peritonsillar",
          "label": "扁桃体周脓肿",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "mono",
          "label": "传染性单核细胞增多症",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "epiglottitis",
          "label": "会厌炎",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "uri",
          "label": "普通上感",
          "correct": false,
          "primaryDept": "general_internal"
        }
      ],
      "correctDiagnosisId": "tonsillitis",
      "correctDrugIds": [
        "amoxicillin_clav"
      ],
      "decoyDrugIds": [
        "oseltamivir",
        "ibuprofen"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "抗生素指征；警惕气道风险。",
      "deteriorationStep": -4,
      "deteriorationInterval": 60,
      "baseCaseId": "ent_tonsillitis_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "咽痛发热 2 天",
        "presentIllness": "咽痛吞咽加重，发热 38.5℃，无呼吸困难，无张口受限。",
        "pastHistory": "既往体健",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "学生",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "否认",
        "physicalExam": "T 38.5℃ P 96 次/分 R 18 次/分 BP 118/70 mmHg。扁桃体肿大充血，可有脓点。",
        "specialtyExam": "耳鼻喉：口咽气道尚通畅",
        "auxExamsOnArrival": "血常规白细胞可升高",
        "preArrivalImpression": "急性上呼吸道感染",
        "arrivalPlanNote": "抗感染、止痛、补液饮食指导【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "ent_ar_01",
      "department": "ent",
      "title": "换季阵发喷嚏清水鼻涕",
      "sex": "male",
      "ageRange": [
        18,
        36
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "鼻痒喷嚏清涕",
      "initialComplexity": -18,
      "initialFace": "F1",
      "chiefComplaint": "「一到春天花粉季就连续打十几个喷嚏，鼻子痒得不行，清鼻涕止不住。」",
      "medicalRecord": "换季反复阵发性喷嚏、大量清水样鼻涕、鼻痒鼻塞 3 年，无发热黄脓涕；前鼻镜见双侧鼻黏膜苍白水肿。",
      "patientStatement": "「每天一睁眼就狂打喷嚏，纸巾一天用完两包，又不发烧，肯定不是感冒吧？」",
      "physicalExam": "T 36.5℃ P 74 次/分 R 16 次/分 BP 116/72 mmHg。双侧下鼻甲肿大，鼻黏膜苍白水肿，鼻道见大量清亮水样分泌物，咽部无脓点。",
      "faceProgression": [
        "F1",
        "F0",
        "F2"
      ],
      "complexityProgression": [
        -18,
        -10,
        -26
      ],
      "labelProgression": [
        "鼻痒喷嚏清涕",
        "变应性鼻炎",
        "症状迁延"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "WBC 正常，嗜酸性粒细胞比例轻度升高 6.8%",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "CRP 正常（排除急性化脓性细菌感染）",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "allergic_rhinitis",
          "label": "变应性鼻炎（过敏性鼻炎）",
          "correct": true,
          "primaryDept": "ent"
        },
        {
          "id": "acute_sinusitis",
          "label": "急性化脓性鼻窦炎",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "uri_cold",
          "label": "普通病毒性感冒",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "epistaxis_ent",
          "label": "鼻出血",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "asthma_ent",
          "label": "支气管哮喘急性发作",
          "correct": false,
          "primaryDept": "pulmonology"
        }
      ],
      "correctDiagnosisId": "allergic_rhinitis",
      "correctDrugIds": [
        "loratadine",
        "montelukast"
      ],
      "decoyDrugIds": [
        "amoxicillin",
        "aspirin"
      ],
      "correctDeviceIds": [],
      "handoffTip": "阵发喷嚏+清涕+鼻黏膜苍白水肿为变应性鼻炎典型表现：一线予二代抗组胺药（氯雷他定）±白三烯受体拮抗剂（孟鲁司特）并避开过敏原，勿滥用抗生素。",
      "deteriorationStep": -5,
      "deteriorationInterval": 65,
      "baseCaseId": "ent_ar_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "换季反复阵发性喷嚏、鼻痒、清水样涕 3 年，加重 1 周",
        "presentIllness": "3 年来每年春秋换季接触花粉或粉尘后突发连串喷嚏、鼻痒、鼻塞及大量清水样鼻涕，每日持续超 1 小时，无发热、黄脓涕及面部压痛。既往皮肤点刺试验提示尘螨及花粉阳性。",
        "pastHistory": "偶有轻度过敏性结膜炎",
        "allergyHistory": "花粉、屋尘螨过敏；否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "母亲有过敏性鼻炎史",
        "physicalExam": "T 36.5℃ P 74 次/分 BP 116/72 mmHg。双侧鼻黏膜苍白水肿，下鼻甲肥大，鼻道清亮分泌物。",
        "specialtyExam": "耳鼻喉科：典型变应性鼻炎鼻腔体征，鼻窦区无压痛",
        "auxExamsOnArrival": "血常规嗜酸性粒细胞偏高，CRP 正常；既往过敏原阳性",
        "preArrivalImpression": "变应性鼻炎（季节性加重）",
        "arrivalPlanNote": "予二代抗组胺药氯雷他定联合孟鲁司特规范控制，辅以生理盐水洗鼻及过敏原防护，无抗菌药物指征【审】",
        "recordSignedBy": "耳鼻喉科门诊医师（系统）",
        "sourceNote": "改编自《中国变应性鼻炎诊断和治疗指南（2022 修订版）》公开教学病例，已去标识"
      },
      "sourceNote": "改编自《中国变应性鼻炎诊断和治疗指南（2022 修订版）》公开教学病例，已去标识"
    },
    {
      "id": "ent_ssnhl_01",
      "department": "ent",
      "title": "单侧突发听力骤降耳鸣",
      "sex": "male",
      "ageRange": [
        34,
        54
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "突发单侧耳聋",
      "initialComplexity": -32,
      "initialFace": "F3",
      "chiefComplaint": "「昨天早上醒来左耳突然听不清电话，还一直嗡嗡响，像隔了层棉花。」",
      "medicalRecord": "熬夜加班后 72 小时内突发左耳听力明显下降伴持续高调耳鸣 2 天，无耳痛流脓；外耳道及鼓膜正常，纯音测听示左耳中重度感音神经性聋。",
      "patientStatement": "「掏耳朵也没耳屎，右耳好好的，左耳突然就几乎听不见了，急死人。」",
      "physicalExam": "T 36.6℃ P 78 次/分 R 16 次/分 BP 124/78 mmHg。双侧外耳道通畅，鼓膜完整标志清，音叉 Weber 试验偏向健侧（右侧），无自发眼震及面瘫。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -32,
        -20,
        -44
      ],
      "labelProgression": [
        "突发单侧耳聋",
        "突发性耳聋",
        "听力恢复窗口紧迫"
      ],
      "exams": [
        {
          "id": "mri",
          "result": "内听道及桥小脑角未见听神经瘤等占位（排除蜗后病变）",
          "displayName": "磁共振成像（MRI）",
          "timeCost": 30
        },
        {
          "id": "glu",
          "result": "空腹血糖 5.3 mmol/L（激素治疗前评估）",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "bp",
          "result": "BP 124/78 mmHg（血压平稳）",
          "displayName": "血压测量（BP）",
          "timeCost": 5
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ssnhl",
          "label": "突发性感音神经性耳聋（左耳）",
          "correct": true,
          "primaryDept": "ent"
        },
        {
          "id": "acute_otitis",
          "label": "急性化脓性中耳炎",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "acoustic_neuroma",
          "label": "听神经瘤（桥小脑角占位）",
          "correct": false,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "stroke_post",
          "label": "后循环脑梗死",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "cerumen",
          "label": "外耳道耵聍栓塞",
          "correct": false,
          "primaryDept": "ent"
        }
      ],
      "correctDiagnosisId": "ssnhl",
      "correctDrugIds": [
        "pred_tab",
        "mecobalamin"
      ],
      "decoyDrugIds": [
        "amoxicillin",
        "ibuprofen"
      ],
      "correctDeviceIds": [],
      "handoffTip": "72h 内突发单侧感音神经性聋属耳科急症，抢抓黄金时间窗尽早予全身糖皮质激素（泼尼松）+神经营养药（甲钴胺），并做内听道 MRI 排除听神经瘤。",
      "deteriorationStep": -8,
      "deteriorationInterval": 50,
      "baseCaseId": "ent_ssnhl_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "突发左耳听力下降伴耳鸣 2 天",
        "presentIllness": "2 天前晨起突发左耳听力骤降，接电话听不清，伴持续性高音调耳鸣及轻度耳闷感，无耳痛流脓、无剧烈眩晕及肢体偏瘫。外院纯音测听示左耳感音神经性聋（平均听阈 65 dBHL）。",
        "pastHistory": "否认糖尿病、消化性溃疡及慢性中耳炎史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "近期连续加班熬夜，精神紧张",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.6℃ P 78 次/分 BP 124/78 mmHg。双侧鼓膜完整正常，Weber 试验偏右，神经系统无偏瘫及共济失调。",
        "specialtyExam": "耳鼻喉科：左耳急性感音神经性听力下降（≥20 dBHL）",
        "auxExamsOnArrival": "纯音测听示左耳平坦型中重度感音神经性聋；内听道 MRI 排听神经瘤；血糖血压正常",
        "preArrivalImpression": "突发性感音神经性耳聋（左耳）",
        "arrivalPlanNote": "抢抓发病早期窗口予醋酸泼尼松规范激素冲击/口服联合甲钴胺营养神经，嘱静养避噪并复查纯音测听【审】",
        "recordSignedBy": "耳鼻喉科门诊医师（系统）",
        "sourceNote": "改编自《中国突发性聋诊断和治疗指南》及 AAO-HNSF 指南公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《中国突发性聋诊断和治疗指南》及 AAO-HNSF 指南公开临床教学病例，已去标识"
    }
  ],
  "dermatology": [
    {
      "id": "derm_eczema_01",
      "department": "dermatology",
      "title": "皮疹渗出瘙痒",
      "sex": "male",
      "ageRange": [
        25,
        50
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "皮疹渗出瘙痒",
      "initialComplexity": -20,
      "initialFace": "F2",
      "chiefComplaint": "「皮疹流水又痒。」",
      "medicalRecord": "慢性湿疹急性渗出加重。",
      "patientStatement": "「越抓越烂。」",
      "physicalExam": "T 36.5℃ P 76 次/分 R 16 次/分 BP 118/72 mmHg。四肢屈侧红斑丘疹渗出结痂。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -20,
        -16,
        -22
      ],
      "labelProgression": [
        "皮疹渗出瘙痒",
        "湿疹急性加重",
        "湿疹"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "可嗜酸升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "可正常",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "hepatic",
          "result": "大致正常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "eczema",
          "label": "湿疹急性加重",
          "correct": true,
          "primaryDept": "dermatology"
        },
        {
          "id": "tinea",
          "label": "体癣",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "psoriasis",
          "label": "银屑病",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "scabies",
          "label": "疥疮",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "cellulitis",
          "label": "继发感染蜂窝织炎",
          "correct": false,
          "primaryDept": "dermatology"
        }
      ],
      "correctDiagnosisId": "eczema",
      "correctDrugIds": [
        "pred_topical",
        "loratadine"
      ],
      "decoyDrugIds": [
        "mupirocin",
        "adrenaline_im"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "外用激素与保湿；感染时调整。",
      "deteriorationStep": -4,
      "deteriorationInterval": 60,
      "baseCaseId": "derm_eczema_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "双小腿瘙痒皮疹反复 2 年，加重 5 天",
        "presentIllness": "慢性反复湿疹，近期搔抓后渗出加重。无全身中毒症状。",
        "pastHistory": "过敏性皮炎史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "T 36.5℃ P 76 次/分 R 16 次/分 BP 118/72 mmHg。双小腿红斑丘疹渗出结痂。",
        "specialtyExam": "皮肤科：皮损边界尚清",
        "auxExamsOnArrival": "无",
        "preArrivalImpression": "皮炎湿疹",
        "arrivalPlanNote": "外用激素、保湿、抗组胺【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "derm_sjs_01",
      "department": "dermatology",
      "title": "服药后全身红斑水疱",
      "sex": "female",
      "ageRange": [
        20,
        60
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "重症药疹",
      "initialComplexity": -90,
      "initialFace": "F7",
      "chiefComplaint": "「吃了药全身红，起泡，嘴巴也烂。」",
      "medicalRecord": "用药后出现广泛红斑、水疱、黏膜受累。",
      "patientStatement": "「皮肤一碰就破，疼得睡不着。」",
      "physicalExam": "弥漫红斑；尼氏征可阳性；黏膜糜烂。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -90,
        -82,
        -50
      ],
      "labelProgression": [
        "重症药疹",
        "SJS/TEN",
        "药疹改善"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "嗜酸或感染征",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "hepatic",
          "result": "可异常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "关注肾功",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "sjs",
          "label": "重症药疹（SJS/TEN倾向）",
          "correct": true,
          "primaryDept": "dermatology"
        },
        {
          "id": "measles",
          "label": "麻疹",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "zoster",
          "label": "泛发型带状疱疹",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "scald",
          "label": "烫伤",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "viral",
          "label": "病毒疹",
          "correct": false,
          "primaryDept": "dermatology"
        }
      ],
      "correctDiagnosisId": "sjs",
      "correctDrugIds": [
        "ns_iv",
        "methylpred_iv"
      ],
      "decoyDrugIds": [
        "ceftriaxone",
        "aspirin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "isolation_kit",
        "infusion_pump"
      ],
      "handoffTip": "立即停可疑药，支持治疗。",
      "deteriorationStep": -12,
      "deteriorationInterval": 35,
      "baseCaseId": "derm_sjs_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "服药后全身皮疹、水疱伴黏膜损害",
        "presentIllness": "用药数日后急性进展的皮肤黏膜损害。",
        "pastHistory": "详细药物史",
        "allergyHistory": "本次即为严重皮肤药物反应",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：初潮约 13 岁，周期 28–30 天，经期 4–5 天，量中，无痛经加重；末次月经约 2 周前（教学设定）",
        "familyHistory": "无特殊",
        "physicalExam": "弥漫红斑；尼氏征可阳性；黏膜糜烂；可有发热。",
        "specialtyExam": "皮损面积与黏膜评分简化",
        "auxExamsOnArrival": "暂缺",
        "preArrivalImpression": "重症药疹待排",
        "arrivalPlanNote": "停药、支持、专科会诊",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "derm_ten_01",
      "department": "dermatology",
      "title": "全身红斑大疱表皮剥脱",
      "sex": "male",
      "ageRange": [
        40,
        75
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "全身红斑大疱表皮剥脱",
      "initialComplexity": -94,
      "initialFace": "F7",
      "chiefComplaint": "「全身红起泡，皮一张就掉，火辣辣的疼。」",
      "medicalRecord": "用药后出现全身红斑、大疱与表皮剥脱，面积广泛，到院疼痛明显、可有低热与黏膜受累。",
      "patientStatement": "「碰一下皮就破，眼睛嘴巴也烂。」",
      "physicalExam": "T 38.2℃ P 105 次/分 R 20 次/分 BP 100/60。躯干四肢广泛红斑大疱，尼氏征可阳性，眼口黏膜糜烂。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -94,
        -86,
        -55
      ],
      "labelProgression": [
        "全身红斑大疱表皮剥脱",
        "TEN",
        "TEN改善"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "可有异常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "hepatic",
          "result": "可有肝损",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "注意肾功与容量",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "电解质紊乱可有",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "crp",
          "result": "升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "culture_blood",
          "result": "感染监测",
          "displayName": "血培养（血培养）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ten",
          "label": "中毒性表皮坏死松解症（TEN）",
          "correct": true,
          "primaryDept": "dermatology"
        },
        {
          "id": "sjs",
          "label": "Stevens-Johnson 综合征",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "ssss",
          "label": "葡萄球菌烫伤样皮肤综合征",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "pemphigus",
          "label": "寻常型天疱疮",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "severe_eczema",
          "label": "重症湿疹",
          "correct": false,
          "primaryDept": "dermatology"
        }
      ],
      "correctDiagnosisId": "ten",
      "correctDrugIds": [
        "ns_iv",
        "methylpred_iv",
        "diphenhydramine"
      ],
      "decoyDrugIds": [
        "allopurinol",
        "carbamazepine",
        "phenytoin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "isolation_kit",
        "infusion_pump"
      ],
      "handoffTip": "立即停可疑药；创面与补液支持、感染防护。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "derm_ten_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "全身红斑大疱伴表皮剥脱 5 天",
        "presentIllness": "服用抗感染药物后出现腹部红斑，迅速扩展融合成大疱表皮剥脱，伴黏膜受累与疼痛。",
        "pastHistory": "可有血管炎等基础并预防性用药史（教学）",
        "allergyHistory": "本次考虑药物相关重症皮损",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "广泛红斑大疱表皮剥脱，黏膜受累，中毒面容",
        "specialtyExam": "皮肤：BSA 受累评估与尼氏征",
        "auxExamsOnArrival": "外院皮损进展记录（教学）",
        "preArrivalImpression": "重症药疹待查（广泛红斑大疱）",
        "arrivalPlanNote": "停可疑药、补液隔离、完善化验与专科处置",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自天山医学院 TEN 公开病例，已去标识"
      },
      "sourceNote": "改编自天山医学院 TEN 公开病例，已去标识"
    },
    {
      "id": "derm_urticaria_01",
      "department": "dermatology",
      "title": "风团瘙痒",
      "sex": "female",
      "ageRange": [
        20,
        45
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "风团瘙痒",
      "initialComplexity": -22,
      "initialFace": "F2",
      "chiefComplaint": "「一身风团，奇痒。」",
      "medicalRecord": "急性风团伴剧痒，可有诱因；无喉鸣休克。",
      "patientStatement": "「一块块鼓起来，抓不停。」",
      "physicalExam": "T 36.6℃ P 88 次/分 R 18 次/分 BP 120/70 mmHg。躯干四肢风团，无黏膜水肿危象。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -22,
        -18,
        -24
      ],
      "labelProgression": [
        "风团瘙痒",
        "急性荨麻疹",
        "荨麻疹"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "大致正常或嗜酸轻度升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "spo2",
          "result": "正常",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "hepatic",
          "result": "大致正常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "urticaria",
          "label": "急性荨麻疹",
          "correct": true,
          "primaryDept": "dermatology"
        },
        {
          "id": "anaphylaxis",
          "label": "过敏性休克",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "cellulitis",
          "label": "蜂窝织炎",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "measles",
          "label": "麻疹",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "drug_rash",
          "label": "固定型药疹",
          "correct": false,
          "primaryDept": "dermatology"
        }
      ],
      "correctDiagnosisId": "urticaria",
      "correctDrugIds": [
        "loratadine"
      ],
      "decoyDrugIds": [
        "adrenaline_im",
        "pred_topical"
      ],
      "correctDeviceIds": [
        "bp_monitor",
        "pulse_oximeter"
      ],
      "handoffTip": "抗组胺；有气道风险立即升级急救。",
      "deteriorationStep": -4,
      "deteriorationInterval": 60,
      "baseCaseId": "derm_urticaria_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "全身风团伴瘙痒 1 天",
        "presentIllness": "进食海鲜后全身风团，此起彼伏。无喉鸣、无呼吸困难、无低血压（非休克）。",
        "pastHistory": "否认慢性荨麻疹",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "T 36.6℃ P 88 次/分 R 18 次/分 BP 120/70 mmHg。躯干四肢风团，无黏膜明显水肿。",
        "specialtyExam": "皮肤：皮肤划痕症可阳性",
        "auxExamsOnArrival": "无",
        "preArrivalImpression": "皮疹待查",
        "arrivalPlanNote": "抗组胺；避免诱因；警惕进展【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "derm_zoster_01",
      "department": "dermatology",
      "title": "单侧簇集水疱伴痛",
      "sex": "male",
      "ageRange": [
        40,
        75
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "带状疱疹",
      "initialComplexity": -28,
      "initialFace": "F3",
      "chiefComplaint": "「一边胸口火辣辣的，起了一串水泡。」",
      "medicalRecord": "单侧沿神经分布簇集水疱，灼痛或刺痛。",
      "patientStatement": "「以为是肌肉痛，后来起泡了才害怕。」",
      "physicalExam": "单侧带状分布丘疹水疱，不越过中线。",
      "faceProgression": [
        "F3",
        "F2",
        "F2"
      ],
      "complexityProgression": [
        -28,
        -22,
        -20
      ],
      "labelProgression": [
        "带状疱疹",
        "带状疱疹",
        "带状疱疹"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "筛查糖尿病",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        }
      ],
      "diagnosisOptions": [
        {
          "id": "zoster",
          "label": "带状疱疹",
          "correct": true,
          "primaryDept": "dermatology"
        },
        {
          "id": "eczema",
          "label": "湿疹",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "hsv",
          "label": "单纯疱疹",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "contact",
          "label": "接触性皮炎",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "cell",
          "label": "蜂窝织炎",
          "correct": false,
          "primaryDept": "dermatology"
        }
      ],
      "correctDiagnosisId": "zoster",
      "correctDrugIds": [
        "acyclovir",
        "pred_tab"
      ],
      "decoyDrugIds": [
        "hydrocortisone_iv",
        "mupirocin"
      ],
      "correctDeviceIds": [],
      "handoffTip": "早期抗病毒；眼部受累需眼科会诊。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "derm_zoster_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "单侧胸背部皮疹伴疼痛数日",
        "presentIllness": "先痛后疹或同时出现，簇集水疱沿肋间分布。",
        "pastHistory": "可有疲劳诱因",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "单侧带状分布丘疹水疱，不越过中线；触痛明显。",
        "specialtyExam": "皮损形态与分布",
        "auxExamsOnArrival": "暂缺",
        "preArrivalImpression": "带状疱疹？肋间神经痛？",
        "arrivalPlanNote": "皮肤科诊治，必要时眼科评估",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《带状疱疹致剧烈神经痛1例》，URL：https://m.iiyi.com/bl/d-62832.html。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《带状疱疹致剧烈神经痛1例》，URL：https://m.iiyi.com/bl/d-62832.html。已去标识，虚构教学用途。"
    },
    {
      "id": "derm_erysipelas_01",
      "department": "dermatology",
      "title": "小腿鲜红水肿斑块伴发热",
      "sex": "female",
      "ageRange": [
        42,
        65
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "小腿红肿热痛",
      "initialComplexity": -32,
      "initialFace": "F3",
      "chiefComplaint": "「右小腿两天前突然红肿发烫，像画了边界一样一片通红，还发烧打哆嗦。」",
      "medicalRecord": "既往足癣趾间糜烂；近 2 天右小腿胫前鲜红色水肿性斑块，边界清楚、皮温高、触痛明显，伴发热 38.6℃ 及同侧腹股沟淋巴结压痛。",
      "patientStatement": "「腿一放下来就胀痛得厉害，红斑摸着滚烫，边缘摸得出界限。」",
      "physicalExam": "T 38.6℃ P 94 次/分 R 18 次/分 BP 128/78 mmHg。右小腿胫前见片状鲜红色水肿性斑块，表面紧张有光泽、边界清楚、皮温高、压痛明显，右足趾缝见浸渍脱屑。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -32,
        -20,
        -46
      ],
      "labelProgression": [
        "小腿红肿热痛",
        "下肢丹毒",
        "软组织感染扩散"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "WBC 15.2×10⁹/L，中性粒细胞 86%（急性细菌感染）",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "CRP 78 mg/L（明显升高）",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "d_dimer",
          "result": "D-二聚体轻度偏高（必要时超声排除深静脉血栓）",
          "displayName": "D-二聚体（D-dimer）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "erysipelas",
          "label": "下肢丹毒（A 群链球菌感染）",
          "correct": true,
          "primaryDept": "dermatology"
        },
        {
          "id": "dvt_leg",
          "label": "下肢深静脉血栓形成",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "eczema_leg",
          "label": "急性接触性皮炎/湿疹",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "herpes_leg",
          "label": "下肢带状疱疹",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "gout_leg",
          "label": "急性痛风性关节炎",
          "correct": false,
          "primaryDept": "immunology"
        }
      ],
      "correctDiagnosisId": "erysipelas",
      "correctDrugIds": [
        "penicillin_g"
      ],
      "decoyDrugIds": [
        "pred_topical",
        "acyclovir"
      ],
      "correctDeviceIds": [],
      "handoffTip": "边界清楚的鲜红水肿斑块+高热+足癣破损门户为丹毒特征；首选青霉素足量足疗程抗链球菌，抬高患肢并后续治足癣防复发，禁外涂激素。",
      "deteriorationStep": -8,
      "deteriorationInterval": 50,
      "baseCaseId": "derm_erysipelas_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "右小腿鲜红肿痛伴发热 2 天",
        "presentIllness": "2 天前无明显外伤突发畏寒发热最高 38.6℃，继而右小腿胫前出现鲜红色水肿性斑块，边界清楚、灼热触痛，行走及下垂时胀痛加重，伴右侧腹股沟淋巴结肿痛。",
        "pastHistory": "右足足癣伴趾间糜烂多年；青霉素皮试阴性",
        "allergyHistory": "青霉素皮试阴性，否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 38.6℃ P 94 次/分 BP 128/78 mmHg。右小腿胫前鲜红色水肿性斑块，边界清楚、皮温高、压痛（+），右足第 4–5 趾间浸渍破损。",
        "specialtyExam": "皮肤科：典型真皮浅层淋巴管炎（丹毒）皮损表现",
        "auxExamsOnArrival": "WBC 15.2×10⁹/L，N 86%，CRP 78 mg/L",
        "preArrivalImpression": "右下肢丹毒",
        "arrivalPlanNote": "首选注射用青霉素钠规范足疗程抗链球菌治疗，抬高患肢局部冷湿敷，待急性期后彻底治疗足癣防复发，禁外用糖皮质激素【审】",
        "recordSignedBy": "皮肤科门诊医师（系统）",
        "sourceNote": "改编自《皮肤软组织感染诊疗指南》丹毒公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《皮肤软组织感染诊疗指南》丹毒公开临床教学病例，已去标识"
    },
    {
      "id": "derm_impetigo_01",
      "department": "dermatology",
      "title": "口周红斑水疱蜜黄色脓痂",
      "sex": "male",
      "ageRange": [
        18,
        28
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "面部脓疱结痂",
      "initialComplexity": -22,
      "initialFace": "F2",
      "chiefComplaint": "「嘴角和鼻翼旁边先起水疱，破了结成一层黄澄澄的厚痂，越抓越多。」",
      "medicalRecord": "口周及鼻翼两侧红斑、薄壁脓疱 4 天，易破溃形成典型蜜黄色厚痂，伴轻度瘙痒与接触播散，伴低热 37.8℃。",
      "patientStatement": "「一开始就一小颗，挠破流黄水，这两天连下巴和脸颊都长出来了。」",
      "physicalExam": "T 37.8℃ P 82 次/分 R 17 次/分 BP 116/72 mmHg。口周、鼻翼及下颌散在红斑基底上薄壁脓疱与糜烂面，覆特征性蜜黄色厚痂，周围窄红晕，无单侧带状分布。",
      "faceProgression": [
        "F2",
        "F1",
        "F3"
      ],
      "complexityProgression": [
        -22,
        -12,
        -32
      ],
      "labelProgression": [
        "面部脓疱结痂",
        "寻常型脓疱疮",
        "自身接种扩散"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "WBC 11.4×10⁹/L，中性粒细胞 78%",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "CRP 18 mg/L（轻度升高）",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "impetigo",
          "label": "寻常型脓疱疮（黄水疮）",
          "correct": true,
          "primaryDept": "dermatology"
        },
        {
          "id": "herpes_simplex",
          "label": "面部带状疱疹",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "eczema_face",
          "label": "急性接触性湿疹",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "sjs_early",
          "label": "重症药疹（SJS/TEN）",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "sle_rash",
          "label": "系统性红斑狼疮蝶形红斑",
          "correct": false,
          "primaryDept": "immunology"
        }
      ],
      "correctDiagnosisId": "impetigo",
      "correctDrugIds": [
        "mupirocin",
        "amoxicillin_clav"
      ],
      "decoyDrugIds": [
        "pred_topical",
        "acyclovir"
      ],
      "correctDeviceIds": [],
      "handoffTip": "蜜黄色厚痂+易自身接种传染为金葡菌/链球菌脓疱疮特征；局部外用莫匹罗星联合广泛/发热时口服阿莫西林克拉维酸钾，禁外涂激素加重感染。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "derm_impetigo_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "口周及面部红斑、脓疱、蜜黄色结痂 4 天",
        "presentIllness": "4 天前口角起红斑薄壁水疱，很快浑浊破溃并结成蜜黄色痂皮，搔抓后迅速向鼻翼及下颌扩散，近 1 日伴轻度低热，无明显神经灼痛。",
        "pastHistory": "体健，否认药疹史",
        "allergyHistory": "否认青霉素等药物过敏",
        "personalHistory": "不吸烟，已嘱毛巾枕巾隔离消毒",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "无特殊",
        "physicalExam": "T 37.8℃ P 82 次/分 BP 116/72 mmHg。口周及鼻翼多发糜烂面及蜜黄色厚痂，无口腔黏膜溃烂及尼氏征阳性。",
        "specialtyExam": "皮肤科：典型细菌性脓疱疮（蜜黄色结痂、自身接种）",
        "auxExamsOnArrival": "WBC 11.4×10⁹/L，N 78%，CRP 18 mg/L",
        "preArrivalImpression": "寻常型脓疱疮（多发伴低热）",
        "arrivalPlanNote": "清洁去痂后外涂莫匹罗星软膏，皮损较多伴低热加用阿莫西林克拉维酸钾口服，加强接触隔离，忌外用激素【审】",
        "recordSignedBy": "皮肤科门诊医师（系统）",
        "sourceNote": "改编自《临床诊疗指南·皮肤病与性病分册》脓疱疮公开教学病例，已去标识"
      },
      "sourceNote": "改编自《临床诊疗指南·皮肤病与性病分册》脓疱疮公开教学病例，已去标识"
    }
  ],
  "general_internal": [
    {
      "id": "gim_anaphylaxis_01",
      "department": "general_internal",
      "title": "用药后皮疹喘憋休克",
      "sex": "female",
      "ageRange": [
        18,
        60
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "用药后皮疹喘憋休克",
      "initialComplexity": -96,
      "initialFace": "F7",
      "chiefComplaint": "「打完针全身痒起疹子，喘不上气，人都要不行了。」",
      "medicalRecord": "暴露过敏原后数分钟内出现皮疹、喉头紧、喘憋与低血压，到院即为过敏性休克。",
      "patientStatement": "「嗓子紧，看东西发黑。」",
      "physicalExam": "全身风团，口唇肿胀，喘鸣，P 130 次/分 BP 70/40 SpO2 90%。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -96,
        -86,
        -55
      ],
      "labelProgression": [
        "用药后皮疹喘憋休克",
        "过敏性休克",
        "休克缓解"
      ],
      "exams": [
        {
          "id": "spo2",
          "result": "降低",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "cbc",
          "result": "可稍后完善",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "ecg",
          "result": "排除心源性",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "glu",
          "result": "排除低血糖",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        }
      ],
      "diagnosisOptions": [
        {
          "id": "anaphylaxis",
          "label": "过敏性休克",
          "correct": true,
          "primaryDept": "general_internal"
        },
        {
          "id": "vasovagal",
          "label": "血管迷走反射",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "asthma",
          "label": "哮喘发作",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "pe",
          "label": "肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "septic_shock",
          "label": "脓毒性休克",
          "correct": false,
          "primaryDept": "general_internal"
        }
      ],
      "correctDiagnosisId": "anaphylaxis",
      "correctDrugIds": [
        "adrenaline_im",
        "ns_iv",
        "diphenhydramine",
        "methylpred_iv"
      ],
      "decoyDrugIds": [
        "metoprolol",
        "morphine_inj",
        "enalapril"
      ],
      "correctDeviceIds": [
        "oxygen_therapy",
        "monitor_multi",
        "nebulizer",
        "crash_cart"
      ],
      "handoffTip": "立即肌注肾上腺素；平卧抬腿、吸氧扩容。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "gim_anaphylaxis_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人及现场人员陈述",
        "chiefComplaintFormal": "用药后皮疹、呼吸困难伴低血压 20 分钟",
        "presentIllness": "注射/服药后迅速出现全身风团、喉紧喘憋、血压下降。",
        "pastHistory": "可有药物过敏史（教学）",
        "allergyHistory": "本次高度可疑药物过敏",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：大致规律（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "风团、喉头水肿征象、低血压、低氧",
        "specialtyExam": "过敏急救：ABC 与肾上腺素时机",
        "auxExamsOnArrival": "床旁 SpO2 降低",
        "preArrivalImpression": "用药后皮疹伴呼吸困难、休克待查",
        "arrivalPlanNote": "肾上腺素、吸氧、补液、监护",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "gim_fever_01",
      "department": "general_internal",
      "title": "发热咳嗽待查",
      "sex": "male",
      "ageRange": [
        18,
        50
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "发热咳嗽",
      "initialComplexity": -22,
      "initialFace": "F2",
      "chiefComplaint": "「发烧咳嗽两天了。」",
      "medicalRecord": "急性上感或肺炎早期。无明确呼吸困难。",
      "patientStatement": "「想开点消炎药赶紧好。」",
      "physicalExam": "咽充血可有；双肺呼吸音清或少许啰音。",
      "faceProgression": [
        "F2",
        "F3",
        "F2"
      ],
      "complexityProgression": [
        -22,
        -26,
        -18
      ],
      "labelProgression": [
        "发热咳嗽",
        "社区感染",
        "上感"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "可正常或轻度升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "可正常或片状影",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "可升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "uri",
          "label": "社区感染（上感/轻症肺炎倾向）",
          "correct": true,
          "primaryDept": "general_internal"
        },
        {
          "id": "tb",
          "label": "活动性结核",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "pe",
          "label": "肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "covid",
          "label": "需排查的传染性呼吸道疾病",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "uti",
          "label": "尿路感染",
          "correct": false,
          "primaryDept": "general_internal"
        }
      ],
      "correctDiagnosisId": "uri",
      "correctDrugIds": [
        "ns_iv"
      ],
      "decoyDrugIds": [
        "meropenem",
        "levofloxacin"
      ],
      "correctDeviceIds": [
        "glucometer",
        "bp_monitor"
      ],
      "handoffTip": "避免一上来就用美罗培南。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "gim_fever_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "发热伴咳嗽 2 天",
        "presentIllness": "急性起病，可有咽痛流涕，无明显咯血胸痛。",
        "pastHistory": "体健",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "咽充血可有；双肺呼吸音清或少许啰音；无发绀。",
        "specialtyExam": "消化专科：腹部压痛/反跳痛等见查体。",
        "auxExamsOnArrival": "暂缺",
        "preArrivalImpression": "急性呼吸道感染",
        "arrivalPlanNote": "对症，完善血常规与胸片后评估是否抗菌",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "gim_hyponatremia_01",
      "department": "general_internal",
      "title": "乏力纳差伴低钠",
      "sex": "female",
      "ageRange": [
        55,
        85
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "低钠血症",
      "initialComplexity": -48,
      "initialFace": "F3",
      "chiefComplaint": "「没劲，不想吃饭，说钠低。」",
      "medicalRecord": "老年或慢性病。乏力、纳差，外院提示低钠。",
      "patientStatement": "「头昏沉沉的，有时候还恶心。」",
      "physicalExam": "脱水或水肿貌需鉴别；神志可淡漠。",
      "faceProgression": [
        "F3",
        "F4",
        "F3"
      ],
      "complexityProgression": [
        -48,
        -54,
        -38
      ],
      "labelProgression": [
        "低钠血症",
        "低钠血症",
        "低钠纠正"
      ],
      "exams": [
        {
          "id": "cmp",
          "result": "血钠显著降低",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "可异常",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "排除高渗",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "plasma_osmo",
          "result": "协助分型",
          "displayName": "血浆渗透压（渗透压）",
          "timeCost": 25
        }
      ],
      "diagnosisOptions": [
        {
          "id": "hypona",
          "label": "低钠血症（病因待进一步分层）",
          "correct": true,
          "primaryDept": "general_internal"
        },
        {
          "id": "stroke",
          "label": "急性脑梗死",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "depression",
          "label": "抑郁障碍",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "hypothyr",
          "label": "甲状腺功能减退症",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "adrenal",
          "label": "肾上腺危象",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "hypona",
      "correctDrugIds": [
        "ns_iv",
        "tolvaptan"
      ],
      "decoyDrugIds": [
        "kcl_iv",
        "magnesium_asp"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump"
      ],
      "handoffTip": "纠正速度需审核。",
      "deteriorationStep": -8,
      "deteriorationInterval": 50,
      "baseCaseId": "gim_hyponatremia_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "乏力、纳差伴血钠降低",
        "presentIllness": "亚急性乏力，外院发现低钠后就诊。",
        "pastHistory": "可有利尿剂或心肺肝病史",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育；已绝经约数年（教学设定）",
        "familyHistory": "无特殊",
        "physicalExam": "脱水或水肿貌需鉴别；神志可淡漠。",
        "specialtyExam": "消化专科：腹部压痛/反跳痛等见查体。",
        "auxExamsOnArrival": "外院血钠降低（加引号）",
        "preArrivalImpression": "电解质紊乱（低钠）待查",
        "arrivalPlanNote": "复查电解质，评估容量状态，专科会诊",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自天山医学院公开页「顽固的低钠血症」病例叙述精神（HTTP 200 核实），见 §28；已去标识。"
      },
      "sourceNote": "改编自天山医学院公开页「顽固的低钠血症」病例叙述精神（HTTP 200 核实），见 §28；已去标识。"
    },
    {
      "id": "gim_septic_shock_01",
      "department": "general_internal",
      "title": "发热寒战低血压尿少",
      "sex": "male",
      "ageRange": [
        50,
        85
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "发热寒战低血压尿少",
      "initialComplexity": -95,
      "initialFace": "F7",
      "chiefComplaint": "「发冷发烧，后来血压测不出，尿也少了。」",
      "medicalRecord": "感染起病后出现低血压需升压、乳酸升高倾向与脏器灌注不足，到院即为脓毒性休克。",
      "patientStatement": "「冷得发抖，心里发慌，没劲。」",
      "physicalExam": "T 39.5℃ P 125 次/分 R 26 次/分 BP 75/45 mmHg。意识淡漠，四肢花斑可有，尿少。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -95,
        -86,
        -55
      ],
      "labelProgression": [
        "发热寒战低血压尿少",
        "脓毒性休克",
        "休克纠正"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高或降低",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "显著升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "culture_blood",
          "result": "血培养送检",
          "displayName": "血培养（血培养）",
          "timeCost": 30
        },
        {
          "id": "cmp",
          "result": "急性肾损伤可有",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "abg",
          "result": "乳酸酸中毒倾向",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "寻找感染灶",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        },
        {
          "id": "ua",
          "result": "尿路感染线索可有",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "septic_shock",
          "label": "脓毒性休克",
          "correct": true,
          "primaryDept": "general_internal"
        },
        {
          "id": "cardiogenic_shock",
          "label": "心源性休克",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "hypovolemic",
          "label": "低血容量休克",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "anaphylaxis",
          "label": "过敏性休克",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "adrenal_crisis",
          "label": "肾上腺危象",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "septic_shock",
      "correctDrugIds": [
        "ns_iv",
        "norepi_iv",
        "piperacillin_tazo"
      ],
      "decoyDrugIds": [
        "metformin",
        "ibuprofen",
        "morphine_inj"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump",
        "oxygen_therapy",
        "syringe_pump"
      ],
      "handoffTip": "液体复苏+早抗菌+升压；送血培养。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "gim_septic_shock_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由家属陈述",
        "chiefComplaintFormal": "发热寒战伴低血压、少尿 1 天",
        "presentIllness": "高热寒战后出现血压下降、意识变差、尿量减少。可有肺部或尿路等感染灶（教学）。",
        "pastHistory": "可有糖尿病等基础病",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "高热、低血压、灌注差、少尿",
        "specialtyExam": "普内：qSOFA/休克评估简化",
        "auxExamsOnArrival": "白细胞与炎症指标升高（教学）",
        "preArrivalImpression": "休克待查（感染？）",
        "arrivalPlanNote": "复苏、抗菌、升压、送培养、定位感染灶",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "gim_uri_01",
      "department": "general_internal",
      "title": "流涕咽痛低热",
      "sex": "male",
      "ageRange": [
        18,
        40
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "流涕咽痛低热",
      "initialComplexity": -12,
      "initialFace": "F1",
      "chiefComplaint": "「感冒了，流鼻涕嗓子疼。」",
      "medicalRecord": "急性流涕咽痛低热，无呼吸困难与脓痰高热危象。",
      "patientStatement": "「就是普通感冒吧。」",
      "physicalExam": "T 37.4℃ P 80 次/分 R 16 次/分 BP 118/70 mmHg。咽稍红，双肺清。",
      "faceProgression": [
        "F1",
        "F0",
        "F1"
      ],
      "complexityProgression": [
        -12,
        -10,
        -14
      ],
      "labelProgression": [
        "流涕咽痛低热",
        "上呼吸道感染",
        "感冒"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "可正常",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "spo2",
          "result": "正常",
          "displayName": "脉搏血氧饱和度（SpO2）",
          "timeCost": 5
        },
        {
          "id": "cxr",
          "result": "大致正常",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "uri",
          "label": "急性上呼吸道感染",
          "correct": true,
          "primaryDept": "general_internal"
        },
        {
          "id": "cap",
          "label": "社区获得性肺炎",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "flu",
          "label": "流行性感冒",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "covid_like",
          "label": "病毒性肺炎倾向",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "strep_pharyngitis",
          "label": "链球菌性咽炎",
          "correct": false,
          "primaryDept": "ent"
        }
      ],
      "correctDiagnosisId": "uri",
      "correctDrugIds": [
        "acetaminophen"
      ],
      "decoyDrugIds": [
        "levofloxacin",
        "oseltamivir"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "对症为主；避免滥用抗菌药。",
      "deteriorationStep": -2,
      "deteriorationInterval": 60,
      "baseCaseId": "gim_uri_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "鼻塞流涕咽痛 2 天",
        "presentIllness": "受凉后鼻塞流涕咽痛，低热，无呼吸困难，无胸痛。",
        "pastHistory": "既往体健",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "职员",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "否认",
        "physicalExam": "T 37.6℃ P 80 次/分 R 16 次/分 BP 120/70 mmHg。咽充血，双肺清。",
        "specialtyExam": "无特殊",
        "auxExamsOnArrival": "无必须",
        "preArrivalImpression": "上感",
        "arrivalPlanNote": "对症处理；流感高危评估【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "gim_uti_01",
      "department": "general_internal",
      "title": "尿频尿急尿痛",
      "sex": "female",
      "ageRange": [
        20,
        40
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "尿频尿急尿痛",
      "initialComplexity": -18,
      "initialFace": "F2",
      "chiefComplaint": "「小便又频又痛，还有点小腹坠。」",
      "medicalRecord": "育龄女性尿频尿急尿痛，无高热腰痛（下尿路）。",
      "patientStatement": "「上厕所火辣辣的。」",
      "physicalExam": "T 36.9℃ P 84 次/分 R 16 次/分 BP 116/70 mmHg。下腹轻压痛，肾区无叩痛。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -18,
        -14,
        -20
      ],
      "labelProgression": [
        "尿频尿急尿痛",
        "急性下尿路感染",
        "下尿路感染"
      ],
      "exams": [
        {
          "id": "ua",
          "result": "白细胞/亚硝酸盐可阳性",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "cbc",
          "result": "可轻度升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "hcg",
          "result": "阴性",
          "displayName": "人绒毛膜促性腺激素（HCG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "cystitis",
          "label": "急性下尿路感染",
          "correct": true,
          "primaryDept": "general_internal"
        },
        {
          "id": "pyelo",
          "label": "急性肾盂肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "vaginitis",
          "label": "阴道炎",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "urolith",
          "label": "尿路结石",
          "correct": false,
          "primaryDept": "urology"
        },
        {
          "id": "pid",
          "label": "盆腔炎",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "cystitis",
      "correctDrugIds": [
        "levofloxacin"
      ],
      "decoyDrugIds": [
        "acetaminophen",
        "ns_iv"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "抗感染；红旗转上尿路/产科。",
      "deteriorationStep": -4,
      "deteriorationInterval": 60,
      "baseCaseId": "gim_uti_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "尿频尿急尿痛 2 天",
        "presentIllness": "尿路刺激征 2 天，尿浑，低热。无腰痛高热寒战。",
        "pastHistory": "否认结石史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "职员",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "T 37.4℃ P 84 次/分 R 16 次/分 BP 118/70 mmHg。下腹轻压痛，肾区无叩痛。",
        "specialtyExam": "无特殊",
        "auxExamsOnArrival": "尿常规白细胞酯酶阳性",
        "preArrivalImpression": "尿路感染？",
        "arrivalPlanNote": "抗感染、多饮水【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "本例写成下尿路感染。重庆医科大学尿路感染标准化病人原文随后出现腰痛、发热与肾区叩痛，更接近急性肾盂肾炎，见新增 `neph_pyelo_01`。本例不把该原文当作下尿路感染的病例来源。"
      },
      "sourceNote": "本例写成下尿路感染。重庆医科大学尿路感染标准化病人原文随后出现腰痛、发热与肾区叩痛，更接近急性肾盂肾炎，见新增 `neph_pyelo_01`。本例不把该原文当作下尿路感染的病例来源。"
    },
    {
      "id": "gim_flu_01",
      "department": "general_internal",
      "title": "突发高热全身酸痛咽痛",
      "sex": "female",
      "ageRange": [
        22,
        42
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "突发高热肌痛",
      "initialComplexity": -26,
      "initialFace": "F3",
      "chiefComplaint": "「昨晚突然烧到 39.3℃，浑身骨头肌肉酸得动不了，头疼咽痛还干咳。」",
      "medicalRecord": "起病 24 小时内突发高热 39.3℃、畏寒、显著全身肌肉酸痛与头痛，伴咽痛干咳；同办公室多人类似症状，甲流抗原阳性，肺部听诊清。",
      "patientStatement": "「比普通感冒难受十倍，全身像被车轧过一样疼，高烧反复退不下来。」",
      "physicalExam": "T 39.2℃ P 104 次/分 R 19 次/分 BP 114/72 mmHg。急性热病容，咽部充血无化脓，双肺呼吸音清未闻及湿啰音，SpO2 98%。",
      "faceProgression": [
        "F3",
        "F1",
        "F4"
      ],
      "complexityProgression": [
        -26,
        -14,
        -38
      ],
      "labelProgression": [
        "突发高热肌痛",
        "甲型流行性感冒",
        "高热持续"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "WBC 5.2×10⁹/L，淋巴细胞比例偏低（符合病毒感染）",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "CRP 16 mg/L（轻度升高，甲流抗原阳性）",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "cxr",
          "result": "双肺纹理稍粗，未见实质渗出（排除肺炎）",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "influenza",
          "label": "流行性感冒（甲型流感）",
          "correct": true,
          "primaryDept": "general_internal"
        },
        {
          "id": "cap_flu",
          "label": "细菌性社区获得性肺炎",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "tonsillitis_flu",
          "label": "急性化脓性扁桃体炎",
          "correct": false,
          "primaryDept": "ent"
        },
        {
          "id": "meningitis_flu",
          "label": "急性细菌性脑膜炎",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "sepsis_flu",
          "label": "脓毒症休克",
          "correct": false,
          "primaryDept": "general_internal"
        }
      ],
      "correctDiagnosisId": "influenza",
      "correctDrugIds": [
        "oseltamivir",
        "acetaminophen"
      ],
      "decoyDrugIds": [
        "amoxicillin",
        "dexamethasone"
      ],
      "correctDeviceIds": [],
      "handoffTip": "起病 48 小时内确诊/高度疑似流感尽早启动奥司他韦抗病毒+对乙酰氨基酚解热镇痛，无继发细菌感染证据不滥用抗生素与激素。",
      "deteriorationStep": -7,
      "deteriorationInterval": 55,
      "baseCaseId": "gim_flu_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "突发高热、全身肌肉酸痛伴咽痛干咳 24 小时",
        "presentIllness": "24 小时前受凉后突发畏寒高热（最高 39.3℃），伴剧烈头痛、全身肌肉关节酸痛、乏力及干咳咽痛，无黄脓痰及胸痛。同办公区有多例流感病例，急查甲型流感抗原阳性。",
        "pastHistory": "体健，未接种本季流感疫苗",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "无特殊",
        "physicalExam": "T 39.2℃ P 104 次/分 R 19 次/分 BP 114/72 mmHg。咽充血无脓点，颈软，双肺清，SpO2 98%。",
        "specialtyExam": "普内科：典型流行性感冒全身中毒症状，无肺炎及脑膜刺激征",
        "auxExamsOnArrival": "甲流抗原（+），WBC 5.2×10⁹/L，胸片未见实变",
        "preArrivalImpression": "流行性感冒（甲型，轻症）",
        "arrivalPlanNote": "发病 48h 黄金窗内立即予奥司他韦抗病毒及对乙酰氨基酚对症退热，嘱多饮水居家隔离，避免无指征滥用阿莫西林或糖皮质激素【审】",
        "recordSignedBy": "普内科门诊医师（系统）",
        "sourceNote": "改编自国家卫健委《流行性感冒诊疗方案》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自国家卫健委《流行性感冒诊疗方案》公开临床教学病例，已去标识"
    },
    {
      "id": "gim_hypokalemia_01",
      "department": "general_internal",
      "title": "纳差腹泻后四肢软瘫乏力",
      "sex": "male",
      "ageRange": [
        28,
        52
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "乏力低钾待查",
      "initialComplexity": -44,
      "initialFace": "F4",
      "chiefComplaint": "「连拉三天肚子吃不下饭，今天两腿发软站不起来，心口还一阵阵发慌。」",
      "medicalRecord": "进食差伴腹泻 3 天，渐进性四肢对称性肌无力伴心悸腹胀；急查血钾 2.6 mmol/L，心电图见明显 U 波及 ST-T 压低，尿量正常。",
      "patientStatement": "「胳膊腿像灌了铅抬不起来，说话意识都清楚，就是浑身没力气。」",
      "physicalExam": "T 36.7℃ P 96 次/分 R 18 次/分 BP 118/74 mmHg。神清，四肢近端肌力 3+ 级、对称减退，腱反射减弱，无病理征，肠鸣音偏弱。",
      "faceProgression": [
        "F4",
        "F2",
        "F6"
      ],
      "complexityProgression": [
        -44,
        -22,
        -74
      ],
      "labelProgression": [
        "乏力低钾待查",
        "血钾回升中",
        "重度低钾心律失常风险"
      ],
      "exams": [
        {
          "id": "cmp",
          "result": "血钾 2.6 mmol/L（中重度低钾血症），血钠 137 mmol/L",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "ecg",
          "result": "T 波低平、明显 U 波、QT/QU 间期延长",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "tsh",
          "result": "TSH 正常（排除甲亢周期性麻痹）",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "肾功能正常，尿量 >40 mL/h（满足安全补钾条件）",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "hypokalemia",
          "label": "低钾血症（中重度）",
          "correct": true,
          "primaryDept": "general_internal"
        },
        {
          "id": "gbs_weak",
          "label": "吉兰-巴雷综合征",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "hyperkalemia_weak",
          "label": "高钾血症",
          "correct": false,
          "primaryDept": "nephrology"
        },
        {
          "id": "stroke_weak",
          "label": "急性脑梗死",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "thyrotoxic_pp",
          "label": "甲亢性周期性麻痹",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "hypokalemia",
      "correctDrugIds": [
        "kcl_sr",
        "kcl_iv"
      ],
      "decoyDrugIds": [
        "furosemide_iv",
        "insulin_r"
      ],
      "correctDeviceIds": [
        "ecg_machine",
        "monitor_multi"
      ],
      "handoffTip": "见尿补钾、严格控浓度与滴速，口服+静脉联合补钾并心电监护；严禁给低钾患者用排钾利尿剂（呋塞米）或胰岛素进一步降钾。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "gim_hypokalemia_01",
      "canBecomeCritical": true,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "腹泻纳差 3 天，进行性四肢乏力伴心悸半天",
        "presentIllness": "3 天前因急性胃肠不适进食极少并水样泻每日 5–6 次，今晨出现双下肢抬举困难、四肢对称性软弱无力伴心悸腹胀，无呼吸困难及大小便失禁。",
        "pastHistory": "否认甲亢及肾小管疾病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，偶饮酒",
        "maritalObstetricHistory": "已婚",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.7℃ P 96 次/分 BP 118/74 mmHg。神清，四肢近端肌力 3+ 级，腱反射减弱，巴氏征阴性，肠鸣音 2 次/分。",
        "specialtyExam": "普内科：典型低钾性弛缓性肌无力与 ECG U 波改变",
        "auxExamsOnArrival": "血钾 2.6 mmol/L，ECG 见 U 波及 T 波低平，TSH 及肾功正常",
        "preArrivalImpression": "低钾血症（胃肠道丢失及摄入不足所致）",
        "arrivalPlanNote": "心电监护下遵循见尿补钾、低浓度慢速原则予口服氯化钾缓释片联合静脉氯化钾补钾，动态复查血钾及 ECG，禁用呋塞米及胰岛素【审】",
        "recordSignedBy": "普内科门诊医师（系统）",
        "sourceNote": "改编自《临床水电解质平衡教学病例》低钾血症公开教学病例，已去标识"
      },
      "sourceNote": "改编自《临床水电解质平衡教学病例》低钾血症公开教学病例，已去标识"
    }
  ],
  "general_surgery": [
    {
      "id": "gs_appendicitis_01",
      "department": "general_surgery",
      "title": "转移性右下腹痛",
      "sex": "male",
      "ageRange": [
        16,
        45
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "阑尾炎待查",
      "initialComplexity": -45,
      "initialFace": "F3",
      "chiefComplaint": "「先肚脐周围疼，后来转到右下腹。」",
      "medicalRecord": "典型转移性右下腹痛，恶心呕吐，低热。",
      "patientStatement": "「走路震动就疼得厉害。」",
      "physicalExam": "麦氏点压痛、反跳痛。",
      "faceProgression": [
        "F3",
        "F4",
        "F3"
      ],
      "complexityProgression": [
        -45,
        -52,
        -38
      ],
      "labelProgression": [
        "阑尾炎待查",
        "急性阑尾炎",
        "阑尾炎术后"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "us_abd",
          "result": "阑尾增粗",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        },
        {
          "id": "hcg",
          "result": "排除妇科急腹症",
          "displayName": "人绒毛膜促性腺激素（HCG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "app",
          "label": "急性阑尾炎",
          "correct": true,
          "primaryDept": "general_surgery"
        },
        {
          "id": "ge",
          "label": "急性胃肠炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "stone",
          "label": "输尿管结石",
          "correct": false,
          "primaryDept": "urology"
        },
        {
          "id": "gyn",
          "label": "妇科急腹症",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "div",
          "label": "憩室炎",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "app",
      "correctDrugIds": [
        "ceftriaxone",
        "metronidazole",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "omeprazole",
        "aspirin"
      ],
      "correctDeviceIds": [
        "surgical_tray",
        "monitor_multi"
      ],
      "handoffTip": "抗感染与手术准备。",
      "deteriorationStep": -10,
      "deteriorationInterval": 50,
      "baseCaseId": "gs_appendicitis_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "转移性右下腹痛 12 小时",
        "presentIllness": "上腹或脐周痛后转移至右下腹，伴恶心。",
        "pastHistory": "可有",
        "allergyHistory": "可设青霉素过敏",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "麦氏点压痛、反跳痛；肠鸣可正常。",
        "specialtyExam": "腹部压痛定位",
        "auxExamsOnArrival": "暂缺",
        "preArrivalImpression": "急性腹痛待查（阑尾炎？）",
        "arrivalPlanNote": "禁食，完善血常规影像，外科评估",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《普外科病例标准化病人——急性阑尾炎（重庆医科大学）》，URL：https://csc.cqmu.edu.cn/info/1044/1222.htm。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《普外科病例标准化病人——急性阑尾炎（重庆医科大学）》，URL：https://csc.cqmu.edu.cn/info/1044/1222.htm。已去标识，虚构教学用途。"
    },
    {
      "id": "gs_cholecystitis_01",
      "department": "general_surgery",
      "title": "右上腹持续痛发热",
      "sex": "female",
      "ageRange": [
        40,
        65
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "右上腹持续痛发热",
      "initialComplexity": -52,
      "initialFace": "F4",
      "chiefComplaint": "「右上腹持续疼，还发烧。」",
      "medicalRecord": "右上腹持续痛伴发热，Murphy 阳性。",
      "patientStatement": "「比平时胆绞痛更厉害，烧起来了。」",
      "physicalExam": "T 38.1℃ P 100 次/分 R 20 次/分 BP 128/78 mmHg。右上腹压痛，Murphy 征阳性。",
      "faceProgression": [
        "F4",
        "F5",
        "F3"
      ],
      "complexityProgression": [
        -52,
        -60,
        -42
      ],
      "labelProgression": [
        "右上腹持续痛发热",
        "急性胆囊炎",
        "胆囊炎好转"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "us_abd",
          "result": "胆囊壁增厚/结石",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        },
        {
          "id": "hepatic",
          "result": "可异常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "amy",
          "result": "大致正常",
          "displayName": "血淀粉酶（AMY）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "注意脱水",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "cholecystitis",
          "label": "急性胆囊炎",
          "correct": true,
          "primaryDept": "general_surgery"
        },
        {
          "id": "cholangitis",
          "label": "急性胆管炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "pud_perf",
          "label": "溃疡穿孔",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "hepatitis",
          "label": "急性肝炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "pyelo",
          "label": "肾盂肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "cholecystitis",
      "correctDrugIds": [
        "ceftriaxone",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "lactulose"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "portable_us"
      ],
      "handoffTip": "抗感染+外科评估。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "gs_cholecystitis_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "右上腹痛伴发热 1 天",
        "presentIllness": "脂餐后右上腹持续性痛，发热，Murphy 阳性。无休克。",
        "pastHistory": "胆囊结石史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "无吸烟",
        "maritalObstetricHistory": "已婚已育；已绝经（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "T 38.2℃ P 100 次/分 R 20 次/分 BP 118/70 mmHg。右上腹压痛，Murphy 阳性。",
        "specialtyExam": "外科腹体征：无板状腹",
        "auxExamsOnArrival": "血常规白细胞升高；腹部超声示胆囊壁增厚伴结石",
        "preArrivalImpression": "急腹症待查",
        "arrivalPlanNote": "禁食、抗感染、外科评估【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "gs_hernia_01",
      "department": "general_surgery",
      "title": "腹股沟可复性肿物",
      "sex": "male",
      "ageRange": [
        40,
        70
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "腹股沟可复性肿物",
      "initialComplexity": -24,
      "initialFace": "F2",
      "chiefComplaint": "「站起来腹股沟鼓一块，躺下能回去。」",
      "medicalRecord": "腹股沟可复性肿物，无嵌顿坏死。",
      "patientStatement": "「搬东西就鼓出来。」",
      "physicalExam": "T 36.5℃ P 76 次/分 R 16 次/分 BP 128/78 mmHg。腹股沟区可复性肿物，腹部软。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -24,
        -20,
        -26
      ],
      "labelProgression": [
        "腹股沟可复性肿物",
        "腹股沟疝",
        "疝"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "coag",
          "result": "术前评估",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "us_abd",
          "result": "腹股沟疝线索",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        },
        {
          "id": "cxr",
          "result": "术前可做",
          "displayName": "胸部 X 线摄影（胸片）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "inguinal_hernia",
          "label": "腹股沟疝",
          "correct": true,
          "primaryDept": "general_surgery"
        },
        {
          "id": "adenitis",
          "label": "淋巴结炎",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "varicocele",
          "label": "精索静脉曲张",
          "correct": false,
          "primaryDept": "urology"
        },
        {
          "id": "tumor",
          "label": "腹股沟肿物待排",
          "correct": false,
          "primaryDept": "oncology"
        },
        {
          "id": "abscess",
          "label": "脓肿",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "inguinal_hernia",
      "correctDrugIds": [
        "acetaminophen"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "ns_iv"
      ],
      "correctDeviceIds": [
        "surgical_tray"
      ],
      "handoffTip": "择期手术评估；嵌顿则急诊升级。",
      "deteriorationStep": -4,
      "deteriorationInterval": 60,
      "baseCaseId": "gs_hernia_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "右侧腹股沟可复性肿物 3 月",
        "presentIllness": "站立或腹压增加时右腹股沟肿物突出，平卧可回纳，无嵌顿坏死表现。",
        "pastHistory": "否认前列腺手术史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "体力劳动",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "T 36.5℃ P 72 次/分 R 16 次/分 BP 128/78 mmHg。右腹股沟可复性肿物。",
        "specialtyExam": "外科：无腹膜刺激征",
        "auxExamsOnArrival": "无必须",
        "preArrivalImpression": "腹股沟肿物待查",
        "arrivalPlanNote": "择期手术评估；嵌顿警告教育",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自公开标准化病人「腹壁和疝外科病例标准化病人——腹股沟疝」（重庆医科大学），已去标识"
      },
      "sourceNote": "改编自公开标准化病人「腹壁和疝外科病例标准化病人——腹股沟疝」（重庆医科大学），已去标识"
    },
    {
      "id": "gs_perforation_01",
      "department": "general_surgery",
      "title": "板状腹",
      "sex": "male",
      "ageRange": [
        30,
        70
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "消化道穿孔",
      "initialComplexity": -92,
      "initialFace": "F7",
      "chiefComplaint": "「突然刀割样腹痛，肚子硬邦邦。」",
      "medicalRecord": "溃疡病史可有。突发剧烈腹痛，腹膜炎体征。",
      "patientStatement": "「碰一下都受不了……」",
      "physicalExam": "板状腹；全腹压痛反跳痛；肝浊音界缩小可有。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -92,
        -82,
        -50
      ],
      "labelProgression": [
        "消化道穿孔",
        "空腔脏器穿孔",
        "穿孔术后"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "axr",
          "result": "膈下游离气体",
          "displayName": "腹部 X 线摄影（腹平片）",
          "timeCost": 15
        },
        {
          "id": "abd_ct",
          "result": "游离气体/穿孔征象",
          "displayName": "腹部计算机断层扫描（腹部 CT）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "perf",
          "label": "消化道穿孔",
          "correct": true,
          "primaryDept": "general_surgery"
        },
        {
          "id": "ap",
          "label": "急性胰腺炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "obs",
          "label": "肠梗阻",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "acs",
          "label": "急性冠脉综合征",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "mes",
          "label": "肠系膜缺血",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "perf",
      "correctDrugIds": [
        "ns_iv",
        "ceftriaxone",
        "metronidazole",
        "pantoprazole_iv"
      ],
      "decoyDrugIds": [
        "aspirin",
        "ibuprofen"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump",
        "surgical_tray",
        "suction"
      ],
      "handoffTip": "急诊手术，禁抗血小板。",
      "deteriorationStep": -14,
      "deteriorationInterval": 30,
      "baseCaseId": "gs_perforation_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "突发全腹痛数小时",
        "presentIllness": "骤然起病的剧烈腹痛，迅速弥漫。",
        "pastHistory": "消化性溃疡史可有",
        "allergyHistory": "否认",
        "personalHistory": "可有吸烟饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "板状腹；全腹压痛反跳痛；肝浊音界缩小可有。",
        "specialtyExam": "腹膜刺激征",
        "auxExamsOnArrival": "立位腹平片膈下游离气体（示例）",
        "preArrivalImpression": "急性腹膜炎，穿孔待排",
        "arrivalPlanNote": "禁食胃肠减压意向，补液抗感染，急手术评估",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "gs_strangulated_obstruction_01",
      "department": "general_surgery",
      "title": "剧烈腹痛腹膜炎休克前",
      "sex": "male",
      "ageRange": [
        40,
        75
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "剧烈腹痛腹膜炎休克前",
      "initialComplexity": -93,
      "initialFace": "F6",
      "chiefComplaint": "「肚子疼得打滚，吐黄水，肚子硬了。」",
      "medicalRecord": "机械性肠梗阻基础上出现持续剧痛、腹膜刺激征与全身中毒/休克前表现，提示绞窄坏死风险。",
      "patientStatement": "「一碰肚子就受不了，冷汗直冒。」",
      "physicalExam": "T 38.0℃ P 120 次/分 R 24 次/分 BP 90/55。腹胀，全腹压痛反跳痛肌紧张，肠鸣音减弱。",
      "faceProgression": [
        "F6",
        "F7",
        "F9"
      ],
      "complexityProgression": [
        -93,
        -85,
        -55
      ],
      "labelProgression": [
        "剧烈腹痛腹膜炎休克前",
        "绞窄性肠梗阻",
        "肠梗阻缓解"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "电解质紊乱、酸中毒可有",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "axr",
          "result": "阶梯状液气平",
          "displayName": "腹部 X 线摄影（腹平片）",
          "timeCost": 15
        },
        {
          "id": "abd_ct",
          "result": "肠梗阻，绞窄征象待评估",
          "displayName": "腹部计算机断层扫描（腹部 CT）",
          "timeCost": 30
        },
        {
          "id": "abg",
          "result": "代谢性酸中毒可有",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "strangulated_sbo",
          "label": "绞窄性肠梗阻",
          "correct": true,
          "primaryDept": "general_surgery"
        },
        {
          "id": "simple_sbo",
          "label": "单纯性肠梗阻",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "pancreatitis",
          "label": "重症胰腺炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "mesenteric_ischemia",
          "label": "肠系膜缺血",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "perforated_ulcer",
          "label": "消化性溃疡穿孔",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "strangulated_sbo",
      "correctDrugIds": [
        "ns_iv",
        "piperacillin_tazo",
        "pantoprazole_iv"
      ],
      "decoyDrugIds": [
        "metoclopramide",
        "morphine_inj",
        "atropine_iv"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump",
        "surgical_tray",
        "suction"
      ],
      "handoffTip": "禁食胃肠减压、液体复苏抗菌；紧急外科探查。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "gs_strangulated_obstruction_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "剧烈腹痛呕吐伴腹膜刺激征 1 天",
        "presentIllness": "腹痛由阵发转为持续剧痛，呕吐，腹胀，出现冷汗与低血压倾向。可有疝或手术史（教学）。",
        "pastHistory": "可有腹部手术史/腹股沟疝史",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "腹膜炎体征、心动过速、低血压倾向",
        "specialtyExam": "普外：绞窄与手术指征评估",
        "auxExamsOnArrival": "腹平片液气平（教学）",
        "preArrivalImpression": "急腹症（肠梗阻？腹膜炎？）",
        "arrivalPlanNote": "复苏、禁食减压、抗菌、紧急外科评估",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "gs_abscess_01",
      "department": "general_surgery",
      "title": "臀部红肿热痛触及波动感",
      "sex": "male",
      "ageRange": [
        24,
        44
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "体表红肿包块",
      "initialComplexity": -26,
      "initialFace": "F3",
      "chiefComplaint": "「右边屁股长了个大包红肿发烫三天，坐都坐不下，摸着软乎乎的还发烧。」",
      "medicalRecord": "久坐后臀部痛性红肿包块 3 天，中心变软有明显波动感，伴发热 38.1℃；超声示皮下 4.5 cm 液化脓腔。",
      "patientStatement": "「一碰就钻心地疼，昨晚开始发烧，擦药膏一点用没有。」",
      "physicalExam": "T 38.1℃ P 88 次/分 R 18 次/分 BP 122/76 mmHg。右臀外上象限见 5×4 cm 红肿隆起，皮温高、触痛剧烈，中心波动感明显，无肛周瘘口。",
      "faceProgression": [
        "F3",
        "F1",
        "F4"
      ],
      "complexityProgression": [
        -26,
        -14,
        -38
      ],
      "labelProgression": [
        "体表红肿包块",
        "体表脓肿切排",
        "脓肿扩散"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "WBC 14.6×10⁹/L，中性粒细胞 84%",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "crp",
          "result": "CRP 52 mg/L（升高）",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "us_abd",
          "result": "浅表软组织超声示右臀皮下 4.5×3.2 cm 无回声液化脓腔，边界清",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "随机血糖 5.8 mmol/L（排除糖尿病易感）",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        }
      ],
      "diagnosisOptions": [
        {
          "id": "superficial_abscess",
          "label": "体表急性化脓性脓肿",
          "correct": true,
          "primaryDept": "general_surgery"
        },
        {
          "id": "erysipelas_surg",
          "label": "丹毒",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "inguinal_hernia",
          "label": "腹股沟嵌顿疝",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "lipoma_benign",
          "label": "皮下脂肪瘤",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "necrotizing_fasciitis",
          "label": "坏死性筋膜炎伴休克",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "superficial_abscess",
      "correctDrugIds": [
        "amoxicillin_clav"
      ],
      "decoyDrugIds": [
        "pred_topical",
        "aspirin"
      ],
      "correctDeviceIds": [
        "surgical_tray"
      ],
      "handoffTip": "触及明确波动感的体表脓肿以急诊切开引流（清创包）为金标准，合并发热辅以敏感抗菌药，严禁外用激素及过早一期缝合。",
      "deteriorationStep": -7,
      "deteriorationInterval": 55,
      "baseCaseId": "gs_abscess_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "右臀部红肿热痛伴发热 3 天",
        "presentIllness": "3 天前右臀部出现硬结伴疼痛，迅速红肿增大并伴跳痛，今晨发热 38.1℃，坐卧困难。外院自涂药膏无缓解来普外科门诊。",
        "pastHistory": "否认糖尿病及免疫缺陷史",
        "allergyHistory": "否认青霉素等药物过敏",
        "personalHistory": "长期久坐办公",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "无特殊",
        "physicalExam": "T 38.1℃ P 88 次/分 BP 122/76 mmHg。右臀见 5×4 cm 红肿包块，表面发亮、皮温高，中心波动感明显，周围无捻发音。",
        "specialtyExam": "普外科：脓肿已成熟液化，具备急诊切开引流指征",
        "auxExamsOnArrival": "WBC 14.6×10⁹/L，CRP 52 mg/L，浅表超声见 4.5 cm 液化脓腔，血糖正常",
        "preArrivalImpression": "右臀部体表脓肿",
        "arrivalPlanNote": "局麻下用急诊清创包规范切开引流、分离脓腔间隔并留置纱条通畅引流，合并全身发热予阿莫西林克拉维酸钾抗感染，定期换药【审】",
        "recordSignedBy": "普外科门诊医师（系统）",
        "sourceNote": "改编自《普外科住培公开教学病例》体表脓肿标准诊治流程，已去标识"
      },
      "sourceNote": "改编自《普外科住培公开教学病例》体表脓肿标准诊治流程，已去标识"
    },
    {
      "id": "gs_asbo_01",
      "department": "general_surgery",
      "title": "术后腹胀绞痛停止排气排便",
      "sex": "male",
      "ageRange": [
        38,
        60
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "急性腹胀绞痛",
      "initialComplexity": -62,
      "initialFace": "F5",
      "chiefComplaint": "「三年前开过阑尾炎手术，今早突然肚子一阵阵绞痛、呕吐，一天没排气排便了。」",
      "medicalRecord": "既往开腹阑尾切除术史；突发阵发性腹绞痛、恶心呕吐、腹胀及停止肛门排气排便 10 小时；腹平片见多个阶梯状小肠气液平面，暂无绞窄腹膜炎。",
      "patientStatement": "「肚皮鼓得像皮球，一阵阵绞着疼，吐出来的都带苦胆水了。」",
      "physicalExam": "T 37.0℃ P 94 次/分 R 20 次/分 BP 118/76 mmHg。全腹膨隆，右下腹见陈旧手术瘢痕，轻压痛，无反跳痛及板状腹，肠鸣音亢进可闻气过水声。",
      "faceProgression": [
        "F5",
        "F3",
        "F6"
      ],
      "complexityProgression": [
        -62,
        -40,
        -84
      ],
      "labelProgression": [
        "急性腹胀绞痛",
        "粘连性肠梗阻",
        "警惕肠绞窄"
      ],
      "exams": [
        {
          "id": "axr",
          "result": "立位腹平片见中下腹多个扩张小肠袢及阶梯状气液平面",
          "displayName": "腹部 X 线摄影（腹平片）",
          "timeCost": 15
        },
        {
          "id": "abd_ct",
          "result": "小肠粘连移行带伴近端肠管积液扩张，暂未见肠壁缺血坏死征",
          "displayName": "腹部计算机断层扫描（腹部 CT）",
          "timeCost": 30
        },
        {
          "id": "cbc",
          "result": "WBC 11.8×10⁹/L，中性粒细胞 80%",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "血钾 3.4 mmol/L，血氯轻度偏低（呕吐丢失）",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "asbo",
          "label": "粘连性小肠梗阻（单纯性）",
          "correct": true,
          "primaryDept": "general_surgery"
        },
        {
          "id": "acute_ge_surg",
          "label": "急性胃肠炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "perf_peritonitis",
          "label": "消化道穿孔伴弥漫性腹膜炎",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "pancreatitis_surg",
          "label": "急性胰腺炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "cholecystitis_surg",
          "label": "急性胆囊炎",
          "correct": false,
          "primaryDept": "general_surgery"
        }
      ],
      "correctDiagnosisId": "asbo",
      "correctDrugIds": [
        "ns_iv",
        "octreotide"
      ],
      "decoyDrugIds": [
        "metoclopramide",
        "domperidone"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump"
      ],
      "handoffTip": "典型痛吐胀闭+腹部手术史+气液平面为粘连性肠梗阻：禁食胃肠减压+补液+奥曲肽减分泌，严禁胃复安/多潘立酮等促动力药以防穿孔，严密观察肠绞窄指征。",
      "deteriorationStep": -11,
      "deteriorationInterval": 45,
      "baseCaseId": "gs_asbo_01",
      "canBecomeCritical": true,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚；病史由本人陈述",
        "chiefComplaintFormal": "阵发性腹痛、腹胀伴呕吐、停止排气排便 10 小时",
        "presentIllness": "3 年前因急性化脓性阑尾炎行开腹切除术。10 小时前饱餐后突发脐周阵发性绞痛、渐进性腹胀及呕吐胃内容物与胆汁，至今未排气排便，无高热及血便。",
        "pastHistory": "开腹阑尾切除术后 3 年",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，偶饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 37.0℃ P 94 次/分 R 20 次/分 BP 118/76 mmHg。全腹膨隆，右下腹见手术瘢痕，轻压痛无肌紧张反跳痛，肠鸣音亢进伴气过水声。",
        "specialtyExam": "普外科：典型机械性肠梗阻四联征，暂未见绞窄性肠梗阻腹膜炎征象",
        "auxExamsOnArrival": "立位腹平片见阶梯状气液平面；腹部 CT 示粘连移行带无绞窄；WBC 11.8×10⁹/L",
        "preArrivalImpression": "粘连性小肠梗阻（单纯性）",
        "arrivalPlanNote": "收入普外科病房；严格禁食水、持续胃肠减压、输液泵规范补液纠电解质及奥曲肽减少消化液分泌，严禁促胃肠动力药，动态评估中转手术指征【审】",
        "recordSignedBy": "普外科值班医师（系统）",
        "sourceNote": "改编自 WSES《粘连性小肠梗阻诊疗指南》普外科住培公开教学病例，已去标识"
      },
      "sourceNote": "改编自 WSES《粘连性小肠梗阻诊疗指南》普外科住培公开教学病例，已去标识"
    }
  ],
  "hematology": [
    {
      "id": "hem_aml_01",
      "department": "hematology",
      "title": "乏力伴血象异常",
      "sex": "female",
      "ageRange": [
        20,
        55
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "血象异常",
      "initialComplexity": -60,
      "initialFace": "F4",
      "chiefComplaint": "「没劲，化验说血细胞不正常。」",
      "medicalRecord": "乏力、苍白，可有出血点或牙龈出血，外周血出现幼稚细胞。",
      "patientStatement": "「牙龈渗血，腿上青一块紫一块。」",
      "physicalExam": "贫血貌；皮肤瘀点；胸骨压痛可有。",
      "faceProgression": [
        "F4",
        "F5",
        "F6"
      ],
      "complexityProgression": [
        -60,
        -68,
        -72
      ],
      "labelProgression": [
        "血象异常",
        "急性白血病",
        "白血病倾向"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "异常细胞，血小板低",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "coag",
          "result": "可异常",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        },
        {
          "id": "marrow",
          "result": "提示急性白血病",
          "displayName": "骨髓穿刺检查（骨穿）",
          "timeCost": 40
        }
      ],
      "diagnosisOptions": [
        {
          "id": "aml",
          "label": "急性白血病",
          "correct": true,
          "primaryDept": "hematology"
        },
        {
          "id": "itp",
          "label": "免疫性血小板减少症",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "aa",
          "label": "再生障碍性贫血",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "ida",
          "label": "缺铁性贫血",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "aa2",
          "label": "再生障碍性贫血",
          "correct": false,
          "primaryDept": "hematology"
        }
      ],
      "correctDiagnosisId": "aml",
      "correctDrugIds": [
        "ns_iv",
        "tranexamic_acid"
      ],
      "decoyDrugIds": [
        "aspirin",
        "heparin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "isolation_kit"
      ],
      "handoffTip": "感染与出血防护，确诊依赖骨髓。",
      "deteriorationStep": -10,
      "deteriorationInterval": 50,
      "baseCaseId": "hem_aml_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "乏力、发现血象异常数日",
        "presentIllness": "进行性乏力，可有出血倾向，外院血常规异常。",
        "pastHistory": "平素体健；否认长期化学毒物职业接触。",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：初潮约 13 岁，周期 28–30 天，经期 4–5 天，量中，无痛经加重；末次月经约 2 周前（教学设定）",
        "familyHistory": "无特殊",
        "physicalExam": "贫血貌；皮肤瘀点；胸骨压痛可有；淋巴结/脾大可有。",
        "specialtyExam": "出血体征与浸润体征",
        "auxExamsOnArrival": "外院血常规示异常细胞（加引号）",
        "preArrivalImpression": "血液系统疾病待查",
        "arrivalPlanNote": "完善血涂片/骨髓，出血感染防护",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《急性髓细胞性白血病M2型典型病例（北京大学第三医院血液内科公开页）》，URL：https://www.puh3.net.cn/xynk/info/1482/2601.htm。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《急性髓细胞性白血病M2型典型病例（北京大学第三医院血液内科公开页）》，URL：https://www.puh3.net.cn/xynk/info/1482/2601.htm。已去标识，虚构教学用途。"
    },
    {
      "id": "hem_anemia_01",
      "department": "hematology",
      "title": "乏力苍白",
      "sex": "female",
      "ageRange": [
        25,
        45
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "乏力苍白",
      "initialComplexity": -30,
      "initialFace": "F3",
      "chiefComplaint": "「没劲、头晕，脸也白。」",
      "medicalRecord": "慢性乏力头晕，月经量多史可有；小细胞低色素线索。",
      "patientStatement": "「爬楼就心慌。」",
      "physicalExam": "T 36.5℃ P 92 次/分 R 18 次/分 BP 108/66 mmHg。贫血貌，睑结膜苍白。",
      "faceProgression": [
        "F3",
        "F2",
        "F3"
      ],
      "complexityProgression": [
        -30,
        -26,
        -32
      ],
      "labelProgression": [
        "乏力苍白",
        "缺铁性贫血",
        "贫血"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "小细胞低色素性贫血",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "ferritin",
          "result": "降低",
          "displayName": "血清铁蛋白（SF）",
          "timeCost": 20
        },
        {
          "id": "serum_iron",
          "result": "降低",
          "displayName": "血清铁（SI）",
          "timeCost": 20
        },
        {
          "id": "gas_stool",
          "result": "可阴性或阳性",
          "displayName": "粪便隐血试验（FOBT）",
          "timeCost": 15
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ida",
          "label": "缺铁性贫血",
          "correct": true,
          "primaryDept": "hematology"
        },
        {
          "id": "thalassemia",
          "label": "地中海贫血",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "anemia_chronic",
          "label": "慢性病贫血",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "b12_def",
          "label": "巨幼细胞贫血",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "leukemia",
          "label": "急性白血病",
          "correct": false,
          "primaryDept": "hematology"
        }
      ],
      "correctDiagnosisId": "ida",
      "correctDrugIds": [
        "ferrous_sulfate"
      ],
      "decoyDrugIds": [
        "vit_b12",
        "folic_acid"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "补铁并找失血/吸收病因。",
      "deteriorationStep": -5,
      "deteriorationInterval": 60,
      "baseCaseId": "hem_anemia_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "乏力头晕面色苍白 2 月",
        "presentIllness": "月经量多史。逐渐乏力头晕，活动气促。无黑便呕血。",
        "pastHistory": "月经过多；否认慢性肾病",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "职员",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "T 36.6℃ P 92 次/分 R 18 次/分 BP 108/64 mmHg。贫血貌，睑结膜苍白，无胸骨压痛。",
        "specialtyExam": "血液：脾不大，浅表淋巴结不大",
        "auxExamsOnArrival": "血常规小细胞低色素贫血",
        "preArrivalImpression": "贫血待查",
        "arrivalPlanNote": "完善铁代谢；寻找失血原因；补铁【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "hem_aplastic_01",
      "department": "hematology",
      "title": "乏力出血发热",
      "sex": "male",
      "ageRange": [
        18,
        35
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "乏力出血发热",
      "initialComplexity": -68,
      "initialFace": "F5",
      "chiefComplaint": "「没劲、鼻子出血，还发烧。」",
      "medicalRecord": "青壮年。乏力、出血倾向与发热；三系减少线索；肝脾不大。",
      "patientStatement": "「牙龈也爱出血，动一动就喘。」",
      "physicalExam": "T 37.8℃ P 100 次/分 R 20 次/分 BP 108/64 mmHg。贫血貌，皮肤瘀点，肝脾不大。",
      "faceProgression": [
        "F5",
        "F6",
        "F5"
      ],
      "complexityProgression": [
        -68,
        -74,
        -60
      ],
      "labelProgression": [
        "乏力出血发热",
        "再生障碍性贫血",
        "再障"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "全血细胞减少",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "coag",
          "result": "大致正常",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        },
        {
          "id": "hiv_screen",
          "result": "阴性",
          "displayName": "人类免疫缺陷病毒筛查（HIV 筛查）",
          "timeCost": 20
        },
        {
          "id": "marrow",
          "result": "增生减低",
          "displayName": "骨髓穿刺检查（骨穿）",
          "timeCost": 40
        },
        {
          "id": "hepatic",
          "result": "大致正常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "aa",
          "label": "再生障碍性贫血倾向",
          "correct": true,
          "primaryDept": "hematology"
        },
        {
          "id": "itp",
          "label": "免疫性血小板减少症",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "leukemia",
          "label": "急性白血病",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "hypersplenism",
          "label": "脾功能亢进",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "mds",
          "label": "骨髓增生异常综合征",
          "correct": false,
          "primaryDept": "hematology"
        }
      ],
      "correctDiagnosisId": "aa",
      "correctDrugIds": [
        "cyclosporine"
      ],
      "decoyDrugIds": [
        "ivig",
        "ferrous_sulfate",
        "pred_tab"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "isolation_kit"
      ],
      "handoffTip": "支持与感染防护；免疫抑制。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "hem_aplastic_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "乏力伴出血倾向与发热数日",
        "presentIllness": "数日来乏力、鼻衄或皮肤瘀点，伴发热。无肝脾肿大主诉。",
        "pastHistory": "既往体健；否认明确毒物/放射接触（教学）",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "青年；无特殊嗜好",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "否认类似血液病家族史",
        "physicalExam": "T 37.8℃ P 100 次/分 R 20 次/分 BP 108/64 mmHg。贫血貌，皮肤瘀点，肝脾不大。",
        "specialtyExam": "血液：浅表淋巴结不大，肝脾肋下未及",
        "auxExamsOnArrival": "外院「血常规三系减少」",
        "preArrivalImpression": "全血细胞减少待查",
        "arrivalPlanNote": "完善涂片与骨穿评估；保护性隔离",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自公开教学材料，已去标识"
      },
      "sourceNote": "改编自公开教学材料，已去标识"
    },
    {
      "id": "hem_itp_01",
      "department": "hematology",
      "title": "牙龈出血血小板低",
      "sex": "female",
      "ageRange": [
        18,
        50
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "出血倾向",
      "initialComplexity": -80,
      "initialFace": "F6",
      "chiefComplaint": "「牙龈血止不住，鼻子也在渗。」",
      "medicalRecord": "急性皮肤黏膜出血，血小板计数极低。",
      "patientStatement": "「一刷牙就满口血。」",
      "physicalExam": "瘀点瘀斑；无肝脾肿大。",
      "faceProgression": [
        "F6",
        "F7",
        "F5"
      ],
      "complexityProgression": [
        -80,
        -86,
        -60
      ],
      "labelProgression": [
        "出血倾向",
        "ITP",
        "ITP改善"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "血小板显著降低",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "coag",
          "result": "大致正常",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        },
        {
          "id": "hiv_screen",
          "result": "排除继发因素",
          "displayName": "人类免疫缺陷病毒筛查（HIV 筛查）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "itp",
          "label": "免疫性血小板减少症",
          "correct": true,
          "primaryDept": "hematology"
        },
        {
          "id": "dic",
          "label": "弥散性血管内凝血",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "aml",
          "label": "急性白血病",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "vitc",
          "label": "维生素缺乏",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "aa",
          "label": "再生障碍性贫血",
          "correct": false,
          "primaryDept": "hematology"
        }
      ],
      "correctDiagnosisId": "itp",
      "correctDrugIds": [
        "methylpred_iv",
        "pred_tab"
      ],
      "decoyDrugIds": [
        "aspirin",
        "heparin",
        "warfarin"
      ],
      "correctDeviceIds": [
        "monitor_multi"
      ],
      "handoffTip": "禁抗栓，激素治疗。",
      "deteriorationStep": -12,
      "deteriorationInterval": 40,
      "baseCaseId": "hem_itp_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "皮肤黏膜出血伴血小板减少",
        "presentIllness": "短期内出血加重，无明确外伤。",
        "pastHistory": "可有上感前驱",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：初潮约 13 岁，周期 28–30 天，经期 4–5 天，量中，无痛经加重；末次月经约 2 周前（教学设定）",
        "familyHistory": "无特殊",
        "physicalExam": "瘀点瘀斑；无肝脾肿大或仅轻度；无高热深部感染必有。",
        "specialtyExam": "血液专科：出血点、贫血貌、肝脾淋巴结见查体。",
        "auxExamsOnArrival": "血小板危急值（示例）",
        "preArrivalImpression": "血小板减少待查，出血风险高",
        "arrivalPlanNote": "止血，完善血常规与涂片，避免有创操作",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "hem_ttp_01",
      "department": "hematology",
      "title": "紫癜溶血神志改变危",
      "sex": "female",
      "ageRange": [
        18,
        60
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "紫癜溶血神志改变危",
      "initialComplexity": -95,
      "initialFace": "F7",
      "chiefComplaint": "「身上青紫，头发懵，还发烧。」",
      "medicalRecord": "发热、皮肤瘀斑、贫血貌与波动性神志改变，血小板极低伴溶血线索，符合 TTP 危重表现。",
      "patientStatement": "「刚才还认识人，一会儿又糊涂了。」",
      "physicalExam": "T 38.5℃ P 110 次/分 R 22 次/分 BP 130/80。皮肤瘀点瘀斑，巩膜黄染可有，神志波动。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -95,
        -86,
        -55
      ],
      "labelProgression": [
        "紫癜溶血神志改变危",
        "TTP",
        "TTP缓解"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "重度血小板减少+贫血",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "coag",
          "result": "大致正常",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        },
        {
          "id": "renal",
          "result": "可有肌酐升高",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        },
        {
          "id": "hepatic",
          "result": "间接胆红素可升高",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "注意电解质",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "head_ct",
          "result": "排除颅内出血",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        }
      ],
      "diagnosisOptions": [
        {
          "id": "ttp",
          "label": "血栓性血小板减少性紫癜（TTP）",
          "correct": true,
          "primaryDept": "hematology"
        },
        {
          "id": "dic",
          "label": "弥散性血管内凝血",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "itp",
          "label": "免疫性血小板减少症",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "evans",
          "label": "Evans 综合征",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "meningitis",
          "label": "中枢神经系统感染",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "ttp",
      "correctDrugIds": [
        "methylpred_iv",
        "ns_iv",
        "ivig"
      ],
      "decoyDrugIds": [
        "aspirin",
        "heparin",
        "tranexamic_acid"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump",
        "isolation_kit"
      ],
      "handoffTip": "紧急血浆置换；激素等支持；避免常规输注血小板。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "hem_ttp_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人及家属陈述",
        "chiefComplaintFormal": "发热乏力伴皮肤瘀斑、神志波动 1 周",
        "presentIllness": "发热乏力后出现四肢瘀斑，血小板极低，继之出现意识波动与黄染倾向。",
        "pastHistory": "平素体健；可有前驱感染（教学）",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；月经史：可有量增多（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "瘀斑、贫血黄染、神志波动、发热",
        "specialtyExam": "血液：微血管病性溶血与神经受累评估",
        "auxExamsOnArrival": "外院血小板极低（教学）",
        "preArrivalImpression": "血小板减少伴神志改变待查",
        "arrivalPlanNote": "监护、完善溶血与凝血、紧急血液科血浆置换路径",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "改编自天山医学院 TTP 公开病例，已去标识"
      },
      "sourceNote": "改编自天山医学院 TTP 公开病例，已去标识"
    },
    {
      "id": "hem_megaloblastic_01",
      "department": "hematology",
      "title": "乏力牛肉舌伴手足麻木",
      "sex": "male",
      "ageRange": [
        52,
        72
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "大细胞性贫血",
      "initialComplexity": -30,
      "initialFace": "F2",
      "chiefComplaint": "「这三个月越来越没劲，舌头光秃秃发红发疼，脚底板走路像踩棉花一样发麻。」",
      "medicalRecord": "长期偏食、饮酒史；渐进性乏力头晕 3 月，伴舌乳头萎缩（牛肉舌）及双足远端麻木；血常规示大细胞性贫血（Hb 78 g/L，MCV 112 fL）伴轻度白细胞/血小板减低。",
      "patientStatement": "「吃了俩月补铁药一点没涨血，反倒脚越来越麻、走路发飘。」",
      "physicalExam": "T 36.5℃ P 90 次/分 R 17 次/分 BP 124/76 mmHg。贫血貌，巩膜轻度柠檬黄染，舌质红绛光滑（牛肉舌），双下肢远端音叉振动觉减弱。",
      "faceProgression": [
        "F2",
        "F1",
        "F3"
      ],
      "complexityProgression": [
        -30,
        -18,
        -42
      ],
      "labelProgression": [
        "大细胞性贫血",
        "巨幼细胞性贫血",
        "神经损害加重"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "Hb 78 g/L，MCV 112 fL（大细胞性贫血），WBC 3.4×10⁹/L，Plt 92×10⁹/L",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "ferritin",
          "result": "血清铁蛋白正常偏高（排除缺铁性贫血）",
          "displayName": "血清铁蛋白（SF）",
          "timeCost": 20
        },
        {
          "id": "hepatic",
          "result": "间接胆红素轻度升高（原位溶血所致轻度黄染）",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "marrow",
          "result": "骨髓红系显著巨幼样变（老浆幼核），粒系巨型变",
          "displayName": "骨髓穿刺检查（骨穿）",
          "timeCost": 40
        }
      ],
      "diagnosisOptions": [
        {
          "id": "megaloblastic_anemia",
          "label": "巨幼细胞性贫血（叶酸/B12 缺乏）",
          "correct": true,
          "primaryDept": "hematology"
        },
        {
          "id": "ida_hem",
          "label": "缺铁性贫血",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "mds_hem",
          "label": "骨髓增生异常综合征（MDS）",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "acute_leukemia_hem",
          "label": "急性白血病",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "cirrhosis_hem",
          "label": "失代偿期肝硬化脾亢",
          "correct": false,
          "primaryDept": "hepatobiliary"
        }
      ],
      "correctDiagnosisId": "megaloblastic_anemia",
      "correctDrugIds": [
        "folic_acid",
        "vit_b12"
      ],
      "decoyDrugIds": [
        "ferrous_sulfate",
        "aspirin"
      ],
      "correctDeviceIds": [],
      "handoffTip": "MCV >100 fL+牛肉舌+手足麻木（深感觉减退）为典型巨幼细胞性贫血；必须叶酸与维生素 B12 同补（单补叶酸会加重脊髓亚急性联合变性），铁蛋白正常勿盲目补铁。",
      "deteriorationStep": -7,
      "deteriorationInterval": 55,
      "baseCaseId": "hem_megaloblastic_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "乏力、头晕伴舌痛及双足麻木 3 个月",
        "presentIllness": "3 个月来无明显失血史渐进性乏力、活动后心悸，伴食欲下降、舌面发红疼痛及双下肢远端针刺麻木感。外院自服铁剂 2 个月无效，查血常规示大细胞性三系减低。",
        "pastHistory": "慢性萎缩性胃炎史；否认消化道出血史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "长期少食新鲜蔬菜，喜饮酒及浓茶",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.5℃ P 90 次/分 BP 124/76 mmHg。贫血貌，牛肉舌，双下肢远端深感觉及振动觉减退，Romberg 征弱阳性。",
        "specialtyExam": "血液科：典型巨幼贫合并亚急性脊髓联合变性早期表现",
        "auxExamsOnArrival": "Hb 78 g/L，MCV 112 fL，血清叶酸及 VitB12 明显降低，铁蛋白正常，骨穿见巨幼红细胞",
        "preArrivalImpression": "巨幼细胞性贫血（叶酸及维生素 B12 混合缺乏）",
        "arrivalPlanNote": "立即予维生素 B12 肌注联合叶酸口服规范补充（严防单用叶酸加重神经损伤），戒酒改善膳食并监测网织红细胞回升及血钾【审】",
        "recordSignedBy": "血液科门诊医师（系统）",
        "sourceNote": "改编自《临床血液学教学病例》巨幼细胞性贫血公开病例，已去标识"
      },
      "sourceNote": "改编自《临床血液学教学病例》巨幼细胞性贫血公开病例，已去标识"
    },
    {
      "id": "hem_warfarin_bleed_01",
      "department": "hematology",
      "title": "服抗凝药后牙龈出血大片瘀斑",
      "sex": "male",
      "ageRange": [
        60,
        76
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "抗凝过量出血危象",
      "initialComplexity": -92,
      "initialFace": "F7",
      "chiefComplaint": "「吃华法林三个月没查凝血，这两天牙龈止不住血，浑身冒出大片紫青瘀斑，还解了暗红尿。」",
      "medicalRecord": "下肢 DVT 术后长期口服华法林，未规律复查 INR；近 2 天牙龈持续渗血、全身大片瘀斑伴肉眼血尿，急查 INR 10.6（危急值）。",
      "patientStatement": "「嘴里老有血腥味漱不净，大腿上没碰着就肿起一大块紫包，有点头晕。」",
      "physicalExam": "T 36.5℃ P 104 次/分 R 20 次/分 BP 98/62 mmHg。面色苍白，口腔牙龈持续渗血，四肢躯干多处大片瘀斑血肿，神清，无局灶神经体征。",
      "faceProgression": [
        "F7",
        "F5",
        "F3"
      ],
      "complexityProgression": [
        -92,
        -66,
        -34
      ],
      "labelProgression": [
        "抗凝过量出血危象",
        "逆转抗凝中",
        "出血趋止"
      ],
      "exams": [
        {
          "id": "pt_inr",
          "result": "PT >70 s，INR 10.6（严重抗凝过量危急值）",
          "displayName": "凝血酶原时间/国际标准化比值（PT/INR）",
          "timeCost": 20
        },
        {
          "id": "coag",
          "result": "APTT 64 s，FIB 2.3 g/L，维生素 K 依赖凝血因子极度减低",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "Hb 86 g/L（较前下降），Plt 185×10⁹/L（排除血小板减少）",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "ua",
          "result": "尿潜血 3+，满视野红细胞",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        }
      ],
      "diagnosisOptions": [
        {
          "id": "warfarin_overdose",
          "label": "华法林抗凝过量伴活动性出血",
          "correct": true,
          "primaryDept": "hematology"
        },
        {
          "id": "itp_bleed",
          "label": "原发免疫性血小板减少症（ITP）",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "ttp_bleed",
          "label": "血栓性血小板减少性紫癜（TTP）",
          "correct": false,
          "primaryDept": "hematology"
        },
        {
          "id": "liver_fail_bleed",
          "label": "急性肝衰竭凝血障碍",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "dic_bleed",
          "label": "弥散性血管内凝血（DIC）",
          "correct": false,
          "primaryDept": "hematology"
        }
      ],
      "correctDiagnosisId": "warfarin_overdose",
      "correctDrugIds": [
        "vitamin_k1"
      ],
      "decoyDrugIds": [
        "warfarin",
        "heparin",
        "aspirin"
      ],
      "correctDeviceIds": [
        "monitor_multi"
      ],
      "handoffTip": "华法林致 INR ≥10 伴活动性出血：立即停用华法林，缓慢静注维生素 K1 并联系输注 PCC/新鲜冰冻血浆紧急逆转，严禁续用华法林/肝素/阿司匹林。",
      "deteriorationStep": -12,
      "deteriorationInterval": 35,
      "baseCaseId": "hem_warfarin_bleed_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚；病史由本人及家属陈述",
        "chiefComplaintFormal": "口服华法林未监测，牙龈渗血伴皮肤大片瘀斑、血尿 2 天",
        "presentIllness": "3 月前因右下肢深静脉血栓形成长期口服华法林，未定期监测 INR，近期合并服药后 2 天前突发牙龈持续出血、四肢大片瘀斑及肉眼血尿，伴头晕心悸。",
        "pastHistory": "右下肢深静脉血栓形成 3 月；高血压 5 年",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "偶饮酒，饮食不规律",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认遗传性出血病史",
        "physicalExam": "T 36.5℃ P 104 次/分 R 20 次/分 BP 98/62 mmHg。贫血貌，牙龈渗血，四肢及躯干大片瘀斑，神经系统查体暂阴性（警惕颅内出血）。",
        "specialtyExam": "血液科：华法林过量致重度凝血障碍，血小板计数正常",
        "auxExamsOnArrival": "INR 10.6，PT >70 s，Hb 86 g/L，Plt 185×10⁹/L，尿红细胞满视野",
        "preArrivalImpression": "华法林抗凝过量伴多部位活动性出血",
        "arrivalPlanNote": "立即停华法林、心电监护；缓慢静脉注射维生素 K1 拮抗，并备新鲜冰冻血浆/凝血酶原复合物紧急逆转，密切监测 INR 及意识防颅内出血【审】",
        "recordSignedBy": "血液科值班医师（系统）",
        "sourceNote": "改编自《华法林抗凝治疗中国专家共识》抗凝过量出血公开教学病例，已去标识"
      },
      "sourceNote": "改编自《华法林抗凝治疗中国专家共识》抗凝过量出血公开教学病例，已去标识"
    }
  ],
  "psychiatry": [
    {
      "id": "psy_anxiety_01",
      "department": "psychiatry",
      "title": "紧张心悸失眠",
      "sex": "female",
      "ageRange": [
        25,
        45
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "紧张心悸失眠",
      "initialComplexity": -24,
      "initialFace": "F2",
      "chiefComplaint": "「总觉得要出事，心慌睡不好。」",
      "medicalRecord": "持续紧张担心、心悸、失眠；心肺检查大致正常。",
      "patientStatement": "「心跳得厉害，老往坏处想。」",
      "physicalExam": "T 36.6℃ P 92 次/分 R 18 次/分 BP 128/78 mmHg。表情焦虑。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -24,
        -20,
        -26
      ],
      "labelProgression": [
        "紧张心悸失眠",
        "焦虑障碍",
        "焦虑"
      ],
      "exams": [
        {
          "id": "ecg",
          "result": "窦速或大致正常",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "tsh",
          "result": "正常",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "anxiety",
          "label": "焦虑障碍倾向",
          "correct": true,
          "primaryDept": "psychiatry"
        },
        {
          "id": "hyperthyroid",
          "label": "甲状腺功能亢进",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "pheo",
          "label": "嗜铬细胞瘤",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "acs",
          "label": "心绞痛",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "panic",
          "label": "惊恐发作",
          "correct": false,
          "primaryDept": "psychiatry"
        }
      ],
      "correctDiagnosisId": "anxiety",
      "correctDrugIds": [
        "sertraline",
        "lorazepam"
      ],
      "decoyDrugIds": [
        "methimazole",
        "nitroglycerin"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "排除器质性疾病后抗焦虑。",
      "deteriorationStep": -4,
      "deteriorationInterval": 60,
      "baseCaseId": "psy_anxiety_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "紧张不安、心悸失眠 3 月",
        "presentIllness": "持续担心、坐立不安、心悸手抖、入睡困难 3 月。心电图大致正常。无精神病性症状。本例无自杀计划。",
        "pastHistory": "否认抑郁症确诊",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "职员；压力大",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "母亲焦虑倾向",
        "physicalExam": "T 36.6℃ P 92 次/分 R 18 次/分 BP 128/78 mmHg。焦虑面容。",
        "specialtyExam": "精神检查：自知力存在；已完成安全评估",
        "auxExamsOnArrival": "心电图正常；促甲状腺激素（TSH）待查",
        "preArrivalImpression": "心悸失眠待查",
        "arrivalPlanNote": "心理评估；排除器质性疾病；药物治疗评估【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "psy_delirium_01",
      "department": "psychiatry",
      "title": "夜间意识混乱",
      "sex": "male",
      "ageRange": [
        70,
        90
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "谵妄",
      "initialComplexity": -72,
      "initialFace": "F5",
      "chiefComplaint": "家属：「晚上认不得人，乱抓管子。」",
      "medicalRecord": "老年急性意识波动、注意力受损，夜间加重。",
      "patientStatement": "「回家……谁偷我东西……」",
      "physicalExam": "定向力差；生命体征可有发热或低氧。",
      "faceProgression": [
        "F5",
        "F6",
        "F5"
      ],
      "complexityProgression": [
        -72,
        -78,
        -58
      ],
      "labelProgression": [
        "谵妄",
        "谵妄待查",
        "谵妄缓解"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "可提示感染",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "可有紊乱",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "排除低血糖",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "ua",
          "result": "泌尿系感染线索",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "head_ct",
          "result": "排除颅内急性病变",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        }
      ],
      "diagnosisOptions": [
        {
          "id": "delirium",
          "label": "谵妄（急性脑病，需查因）",
          "correct": true,
          "primaryDept": "psychiatry"
        },
        {
          "id": "ad",
          "label": "阿尔茨海默病（仅此）",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "psych",
          "label": "原发性精神病性障碍",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "dep",
          "label": "抑郁发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "ad2",
          "label": "痴呆伴精神行为症状",
          "correct": false,
          "primaryDept": "psychiatry"
        }
      ],
      "correctDiagnosisId": "delirium",
      "correctDrugIds": [
        "ns_iv",
        "ceftriaxone"
      ],
      "decoyDrugIds": [
        "clonazepam",
        "sertraline"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "glucometer"
      ],
      "handoffTip": "勿用苯二氮䓬类，先查感染代谢。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "psy_delirium_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "急性意识混乱伴注意力波动",
        "presentIllness": "数小时至数日内出现意识清晰度波动，夜间加重。",
        "pastHistory": "多种慢性病与多重用药",
        "allergyHistory": "记录",
        "personalHistory": "老年",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "定向力差；生命体征可有发热或低氧；神经系统局灶体征需查。",
        "specialtyExam": "谵妄筛查简化（注意力、波动性）",
        "auxExamsOnArrival": "可有外院正常头颅 CT",
        "preArrivalImpression": "精神行为异常待查（谵妄？痴呆加重？）",
        "arrivalPlanNote": "生命支持，系统排查诱因，避免不必要镇静",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "无可靠公开 URL；教学虚构病例。"
      },
      "sourceNote": "无可靠公开 URL；教学虚构病例。"
    },
    {
      "id": "psy_depression_01",
      "department": "psychiatry",
      "title": "情绪低落兴趣下降",
      "sex": "female",
      "ageRange": [
        25,
        55
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "抑郁发作",
      "initialComplexity": -40,
      "initialFace": "F3",
      "chiefComplaint": "家属：「高兴不起来，不想上班，睡眠也差。」",
      "medicalRecord": "情绪低落、兴趣下降、早醒、自责，社会功能受损。",
      "patientStatement": "「什么都没意思……脑子转不动。」",
      "physicalExam": "生命体征大致正常；神经系统查体无定位体征；精神检查：情感低落。",
      "faceProgression": [
        "F3",
        "F2",
        "F2"
      ],
      "complexityProgression": [
        -40,
        -32,
        -28
      ],
      "labelProgression": [
        "抑郁发作",
        "抑郁发作",
        "抑郁缓解"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "tsh",
          "result": "正常",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        },
        {
          "id": "hepatic",
          "result": "正常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "eeg",
          "result": "无明显异常",
          "displayName": "脑电图（EEG）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "mdd",
          "label": "抑郁发作（心境障碍）",
          "correct": true,
          "primaryDept": "psychiatry"
        },
        {
          "id": "hypothyr",
          "label": "甲状腺功能减退症",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "dementia",
          "label": "痴呆",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "schizo",
          "label": "精神分裂症",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "hypothyr2",
          "label": "甲状腺功能减退",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "mdd",
      "correctDrugIds": [
        "sertraline",
        "clonazepam"
      ],
      "decoyDrugIds": [
        "methimazole",
        "haloperidol"
      ],
      "correctDeviceIds": [],
      "handoffTip": "安全评估与陪伴，排器质病。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "psy_depression_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人或家属陈述",
        "chiefComplaintFormal": "情绪低落、兴趣下降复发数周",
        "presentIllness": "发作性病程，生物性症状（早醒、食欲下降等）可有。",
        "pastHistory": "可有既往发作与用药史",
        "allergyHistory": "否认",
        "personalHistory": "职业与应激因素去标识改写",
        "maritalObstetricHistory": "已婚；月经史：初潮约 13 岁，周期 28–30 天，经期 4–5 天，量中，无痛经加重；末次月经约 2 周前（教学设定）",
        "familyHistory": "可询问精神疾病家族史",
        "physicalExam": "生命体征大致正常；神经系统查体无定位体征；精神检查：情感低落，自知力可部分受损。",
        "specialtyExam": "精神检查要点（情感、思维、自知力、风险评估简化）",
        "auxExamsOnArrival": "外院脑 CT/EEG 可正常（加引号）",
        "preArrivalImpression": "情绪障碍待查，需排除器质性疾病",
        "arrivalPlanNote": "完善甲功等，安全评估，专科治疗",
        "recordSignedBy": "急诊/门诊医师（系统）",
        "sourceNote": "改编自公开病例《精神科病例标准化病人——抑郁症（重庆医科大学）》，URL：https://csc.cqmu.edu.cn/info/1044/1233.htm。已去标识，虚构教学用途。"
      },
      "sourceNote": "改编自公开病例《精神科病例标准化病人——抑郁症（重庆医科大学）》，URL：https://csc.cqmu.edu.cn/info/1044/1233.htm。已去标识，虚构教学用途。"
    },
    {
      "id": "psy_insomnia_01",
      "department": "psychiatry",
      "title": "入睡困难",
      "sex": "male",
      "ageRange": [
        30,
        55
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "入睡困难",
      "initialComplexity": -16,
      "initialFace": "F1",
      "chiefComplaint": "「躺下好久睡不着，白天没精神。」",
      "medicalRecord": "慢性入睡困难或早醒，影响日间功能；无重性抑郁精神病性症状。",
      "patientStatement": "「数羊都没用。」",
      "physicalExam": "T 36.5℃ P 72 次/分 R 16 次/分 BP 122/76 mmHg。一般情况可。",
      "faceProgression": [
        "F1",
        "F0",
        "F1"
      ],
      "complexityProgression": [
        -16,
        -12,
        -18
      ],
      "labelProgression": [
        "入睡困难",
        "失眠障碍",
        "失眠"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "tsh",
          "result": "正常",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        },
        {
          "id": "glu",
          "result": "正常",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "ecg",
          "result": "大致正常",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        }
      ],
      "diagnosisOptions": [
        {
          "id": "insomnia",
          "label": "失眠障碍",
          "correct": true,
          "primaryDept": "psychiatry"
        },
        {
          "id": "depression",
          "label": "抑郁发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "osa",
          "label": "阻塞性睡眠呼吸暂停",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "hyperthyroid",
          "label": "甲亢",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "rls",
          "label": "不宁腿综合征",
          "correct": false,
          "primaryDept": "neurology"
        }
      ],
      "correctDiagnosisId": "insomnia",
      "correctDrugIds": [
        "lorazepam"
      ],
      "decoyDrugIds": [
        "haloperidol",
        "morphine_inj"
      ],
      "correctDeviceIds": [
        "bp_monitor"
      ],
      "handoffTip": "睡眠卫生优先；药物短期。",
      "deteriorationStep": -3,
      "deteriorationInterval": 60,
      "baseCaseId": "psy_insomnia_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "入睡困难早醒 2 月",
        "presentIllness": "工作压力后入睡困难、早醒，白天疲劳。无严重抑郁与自杀意念（本例）。",
        "pastHistory": "否认精神疾病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "偶饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "T 36.5℃ P 72 次/分 R 16 次/分 BP 124/76 mmHg。精神检查合作。",
        "specialtyExam": "安全评估：无即时危险",
        "auxExamsOnArrival": "无",
        "preArrivalImpression": "失眠",
        "arrivalPlanNote": "睡眠卫生教育；必要时短程药物【审】",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "psy_nms_01",
      "department": "psychiatry",
      "title": "高热肌僵意识变危",
      "sex": "male",
      "ageRange": [
        20,
        55
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "高热肌僵意识变危",
      "initialComplexity": -94,
      "initialFace": "F7",
      "chiefComplaint": "家属：「吃了精神病的药以后高烧，身体硬邦邦，人不清楚。」",
      "medicalRecord": "抗精神病药治疗后出现高热、铅管样肌僵、意识改变与自主神经紊乱。",
      "patientStatement": "「烫……动不了……」",
      "physicalExam": "T 40.0℃ P 130 次/分 R 28 次/分 BP 160/100。大汗，肌肉强直，意识模糊。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -94,
        -86,
        -55
      ],
      "labelProgression": [
        "高热肌僵意识变危",
        "NMS",
        "NMS缓解"
      ],
      "exams": [
        {
          "id": "ck",
          "result": "肌酸激酶显著升高",
          "displayName": "肌酸激酶（CK）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "可有急性肾损伤",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "abg",
          "result": "代谢紊乱可有",
          "displayName": "动脉血气分析（ABG）",
          "timeCost": 15
        },
        {
          "id": "ua",
          "result": "可有肌红蛋白尿线索",
          "displayName": "尿常规（UA）",
          "timeCost": 15
        },
        {
          "id": "hepatic",
          "result": "可有异常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "nms",
          "label": "抗精神病药恶性综合征（NMS）",
          "correct": true,
          "primaryDept": "psychiatry"
        },
        {
          "id": "serotonin_syndrome",
          "label": "血清素综合征",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "meningitis",
          "label": "中枢神经系统感染",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "heat_stroke",
          "label": "中暑",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "catatonia",
          "label": "紧张症",
          "correct": false,
          "primaryDept": "psychiatry"
        }
      ],
      "correctDiagnosisId": "nms",
      "correctDrugIds": [
        "ns_iv",
        "diazepam_iv",
        "lorazepam"
      ],
      "decoyDrugIds": [
        "haloperidol",
        "metoclopramide",
        "olanzapine"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy",
        "infusion_pump",
        "urine_monitor"
      ],
      "handoffTip": "立即停用致病抗精神病药；降温补液、苯二氮䓬；监测横纹肌溶解与肾损。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "psy_nms_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由家属陈述",
        "chiefComplaintFormal": "抗精神病治疗后高热、肌僵、意识障碍 2 天",
        "presentIllness": "精神科用药后出现高热、全身肌肉强直、大汗与意识变差，进行性加重。",
        "pastHistory": "精神障碍，近期调整抗精神病药（教学）",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "未婚或已婚（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "超高热、肌僵、自主神经紊乱、意识模糊",
        "specialtyExam": "精神/急诊：NMS 评估与停药",
        "auxExamsOnArrival": "CK 升高线索（教学）",
        "preArrivalImpression": "高热伴肌僵、意识障碍待查（感染？药物反应？中暑？）",
        "arrivalPlanNote": "停嫌疑药、降温补液监护、完善 CK 与感染排查",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "psy_bipolar_mania_01",
      "department": "psychiatry",
      "title": "情绪高涨话多彻夜不眠",
      "sex": "male",
      "ageRange": [
        20,
        34
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "兴奋躁动不眠",
      "initialComplexity": -52,
      "initialFace": "F4",
      "chiefComplaint": "「（家属代诉）这一周他每天只睡两小时却精力爆棚，滔滔不绝吹大牛、乱刷卡投资，劝两句就发火。」",
      "medicalRecord": "既往有抑郁发作史；近 1 周持续情绪高涨、思维奔逸、夸大观念、睡眠需求骤减、冲动消费与易激惹，无明确幻觉；甲功及头颅影像正常。",
      "patientStatement": "「我脑子前所未有地清醒，马上要做成几个亿的项目，真不知道家里人拉我来医院干嘛！」",
      "physicalExam": "T 36.6℃ P 92 次/分 R 18 次/分 BP 128/80 mmHg。语速极快、声调高亢、随境转移，情绪高涨具感染力但易激惹，自知力缺失，无肌强直高热。",
      "faceProgression": [
        "F4",
        "F2",
        "F5"
      ],
      "complexityProgression": [
        -52,
        -32,
        -68
      ],
      "labelProgression": [
        "兴奋躁动不眠",
        "双相躁狂控制中",
        "躁动冲动升级"
      ],
      "exams": [
        {
          "id": "tsh",
          "result": "TSH 正常（排除甲亢所致兴奋躁动）",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        },
        {
          "id": "ft4",
          "result": "FT4 正常",
          "displayName": "游离甲状腺素（FT4）",
          "timeCost": 20
        },
        {
          "id": "head_ct",
          "result": "颅内未见器质性病变",
          "displayName": "头颅计算机断层扫描（头颅 CT）",
          "timeCost": 25
        },
        {
          "id": "renal",
          "result": "肾功能正常（碳酸锂用药前基线）",
          "displayName": "肾功能（BUN/Cr）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "bipolar_mania",
          "label": "双相情感障碍（躁狂发作）",
          "correct": true,
          "primaryDept": "psychiatry"
        },
        {
          "id": "major_depression",
          "label": "单相抑郁发作",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "hyperthyroid_psy",
          "label": "甲状腺功能亢进所致精神障碍",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "delirium_psy",
          "label": "急性谵妄状态",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "gad_psy",
          "label": "广泛性焦虑障碍",
          "correct": false,
          "primaryDept": "psychiatry"
        }
      ],
      "correctDiagnosisId": "bipolar_mania",
      "correctDrugIds": [
        "lithium",
        "olanzapine"
      ],
      "decoyDrugIds": [
        "fluoxetine",
        "sertraline"
      ],
      "correctDeviceIds": [],
      "handoffTip": "双相躁狂首选心境稳定剂（碳酸锂）联合非典型抗精神病药（奥氮平），严禁单用 SSRI 抗抑郁药（氟西汀/舍曲林）以免诱发转躁恶化，需查甲功排躯体病因。",
      "deteriorationStep": -9,
      "deteriorationInterval": 50,
      "baseCaseId": "psy_bipolar_mania_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，未婚；病史由家属及本人共同陈述",
        "chiefComplaintFormal": "情绪高涨、话多、睡眠需求显著减少伴冲动消费 1 周",
        "presentIllness": "1 周前无明显诱因突发极度兴奋话多，自夸能力超群能拯救公司，每晚仅睡 2–3 小时仍精力充沛，四处借钱盲目投资，稍受劝阻即勃然大怒。既往 1 年前曾有持续 1 月情绪低落史。",
        "pastHistory": "1 年前曾有短暂抑郁发作史（未规律诊治）；否认物质滥用",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "未婚",
        "familyHistory": "姑母有情感障碍病史",
        "physicalExam": "T 36.6℃ P 92 次/分 BP 128/80 mmHg。衣着鲜艳，语速极快、思维奔逸，情感高涨且易激惹，自知力缺乏。",
        "specialtyExam": "精神检查：典型三高症状（情感高涨、思维奔逸、意志行为增强），定向力完整",
        "auxExamsOnArrival": "TSH/FT4 正常，头颅 CT 阴性，肾功电解质基线正常",
        "preArrivalImpression": "双相情感障碍，目前为躁狂发作",
        "arrivalPlanNote": "收治精神科病房防冲动与财产风险；予碳酸锂联合奥氮平规范稳境控制急性躁狂，严禁单用抗抑郁药，定期监测血锂浓度及甲功肾功【审】",
        "recordSignedBy": "精神科值班医师（系统）",
        "sourceNote": "改编自《中国双相障碍防治指南》精神科公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《中国双相障碍防治指南》精神科公开临床教学病例，已去标识"
    },
    {
      "id": "psy_panic_01",
      "department": "psychiatry",
      "title": "突发心慌胸闷强烈濒死感",
      "sex": "female",
      "ageRange": [
        24,
        40
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "突发濒死惊恐",
      "initialComplexity": -26,
      "initialFace": "F3",
      "chiefComplaint": "「开会时突然心跳狂飙、透不过气、大汗发抖，觉得马上要猝死了，二十分钟后又自己好了。」",
      "medicalRecord": "反复无预警突发剧烈心悸、胸闷窒息感、手抖大汗及强烈濒死感 3 个月，每次 15–20 分钟自限；多次急诊心电图、肌钙蛋白及甲功均正常，因恐惧再发不敢乘地铁。",
      "patientStatement": "「查了三次心脏都没毛病，可每次发作都真像要死掉一样，现在出门就害怕。」",
      "physicalExam": "T 36.5℃ P 86 次/分 R 18 次/分 BP 120/76 mmHg。神清，神情紧张，呼吸略促，心肺听诊无杂音及啰音，甲状腺不大，现实检验能力完好。",
      "faceProgression": [
        "F3",
        "F1",
        "F3"
      ],
      "complexityProgression": [
        -26,
        -14,
        -34
      ],
      "labelProgression": [
        "突发濒死惊恐",
        "惊恐障碍",
        "预期焦虑加重"
      ],
      "exams": [
        {
          "id": "ecg",
          "result": "窦性心律，未见 ST-T 缺血及恶性心律失常",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "ctn",
          "result": "肌钙蛋白阴性（排除急性冠脉综合征）",
          "displayName": "肌钙蛋白（cTn）",
          "timeCost": 20
        },
        {
          "id": "tsh",
          "result": "TSH 正常（排除甲状腺功能亢进）",
          "displayName": "促甲状腺激素（TSH）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "panic_disorder",
          "label": "惊恐障碍（急性焦虑发作）",
          "correct": true,
          "primaryDept": "psychiatry"
        },
        {
          "id": "acs_panic",
          "label": "急性冠脉综合征",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "pe_panic",
          "label": "急性肺栓塞",
          "correct": false,
          "primaryDept": "pulmonology"
        },
        {
          "id": "hyperthyroid_panic",
          "label": "甲状腺功能亢进症",
          "correct": false,
          "primaryDept": "endocrinology"
        },
        {
          "id": "schizophrenia_panic",
          "label": "精神分裂症",
          "correct": false,
          "primaryDept": "psychiatry"
        }
      ],
      "correctDiagnosisId": "panic_disorder",
      "correctDrugIds": [
        "escitalopram",
        "alprazolam"
      ],
      "decoyDrugIds": [
        "nitroglycerin",
        "amiodarone"
      ],
      "correctDeviceIds": [
        "ecg_machine"
      ],
      "handoffTip": "先以心电图、肌钙蛋白和甲功稳妥排除心肺/内分泌器质性急症；确诊惊恐障碍予 SSRI（艾司西酞普兰）长期治本+短期小剂量阿普唑仑救急，并配合 CBT 认知行为治疗。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "psy_panic_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复突发心悸、窒息感伴强烈濒死感 3 个月",
        "presentIllness": "3 个月前在会议室无明显诱因突发心跳剧烈、憋气、大汗颤抖及强烈濒死感，约 15–20 分钟自行缓解。此后每周发作 2–3 次，伴明显预期焦虑及回避地铁等封闭场所，多次急诊心肺及甲功检查均阴性。",
        "pastHistory": "否认冠心病、哮喘及甲状腺疾病史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "工作压力大，偶饮浓咖啡",
        "maritalObstetricHistory": "已婚；月经规律",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.5℃ P 86 次/分 BP 120/76 mmHg。焦虑面容，心律齐无杂音，双肺清，自知力与现实检验能力完好。",
        "specialtyExam": "精神检查：典型急性惊恐发作伴预期焦虑与场所回避，无幻觉妄想",
        "auxExamsOnArrival": "ECG 窦性心律正常，cTn 阴性，TSH 正常",
        "preArrivalImpression": "惊恐障碍",
        "arrivalPlanNote": "排除器质性心肺急症后，予艾司西酞普兰小剂量起始巩固治本，短期按需小剂量阿普唑仑缓解急性惊恐，联合 CBT 呼吸放松与认知重建【审】",
        "recordSignedBy": "精神科门诊医师（系统）",
        "sourceNote": "改编自《中国焦虑障碍防治指南》惊恐障碍公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《中国焦虑障碍防治指南》惊恐障碍公开临床教学病例，已去标识"
    }
  ],
  "hepatobiliary": [
    {
      "id": "hep_aclf_enceph_01",
      "department": "hepatobiliary",
      "title": "黄疸谵妄凝血差",
      "sex": "male",
      "ageRange": [
        40,
        60
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "黄疸谵妄凝血差",
      "initialComplexity": -94,
      "initialFace": "F7",
      "chiefComplaint": "「胡言乱语，眼睛黄得吓人，肚子也胀。」",
      "medicalRecord": "乙肝肝硬化基础。腹胀乏力再发加重伴胡言乱语数日，黄疸深，凝血差。",
      "patientStatement": "家属：「他认不得人了，话也不对题。」",
      "physicalExam": "T 38.5℃ P 100 次/分 R 22 次/分 BP 100/60 mmHg。对答不切题，巩膜重度黄染，腹水征阳性，扑翼样震颤可引出。",
      "faceProgression": [
        "F7",
        "F6",
        "F9"
      ],
      "complexityProgression": [
        -94,
        -86,
        -55
      ],
      "labelProgression": [
        "黄疸谵妄凝血差",
        "慢加急性肝衰竭",
        "肝衰竭缓解"
      ],
      "exams": [
        {
          "id": "hepatic",
          "result": "胆红素显著升高，转氨酶可升高或胆酶分离",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "pt_inr",
          "result": "PT 显著延长，INR 升高",
          "displayName": "凝血酶原时间/国际标准化比值（PT/INR）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "可有血小板降低",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "cmp",
          "result": "可有低钠",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "abd_ct",
          "result": "肝硬化、腹水、脾大倾向",
          "displayName": "腹部计算机断层扫描（腹部 CT）",
          "timeCost": 30
        },
        {
          "id": "culture_blood",
          "result": "感染筛查送检",
          "displayName": "血培养（血培养）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "aclf_he",
          "label": "慢加急性肝衰竭伴肝性脑病",
          "correct": true,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "septic_enceph",
          "label": "脓毒症脑病",
          "correct": false,
          "primaryDept": "general_internal"
        },
        {
          "id": "ich",
          "label": "颅内出血",
          "correct": false,
          "primaryDept": "neurosurgery"
        },
        {
          "id": "alcohol_wdraw",
          "label": "酒精戒断谵妄",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "uremic_enceph",
          "label": "尿毒症脑病",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "aclf_he",
      "correctDrugIds": [
        "lactulose",
        "albumin_iv",
        "ceftriaxone",
        "vitamin_k1"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "diazepam_iv",
        "aspirin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "oxygen_therapy"
      ],
      "handoffTip": "降血氨、抗感染、纠正凝血与支持；评估人工肝/移植指征。",
      "deteriorationStep": -16,
      "deteriorationInterval": 25,
      "baseCaseId": "hep_aclf_enceph_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史主要由家属陈述",
        "chiefComplaintFormal": "腹胀乏力再发加重伴胡言乱语 3 天",
        "presentIllness": "乙肝肝硬化史。近 3 日腹胀乏力加重并出现胡言乱语、定向力障碍，尿黄加深。",
        "pastHistory": "慢性乙型肝炎/肝硬化；既往可有曲张静脉治疗史（教学）",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "否认近期大量饮酒（教学设定）",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "肝病面容，黄疸，腹水征，扑翼样震颤，对答不切题",
        "specialtyExam": "肝胆：腹水与脑病分级简化记录",
        "auxExamsOnArrival": "外院「胆红素与凝血异常」",
        "preArrivalImpression": "肝硬化失代偿、意识障碍待查",
        "arrivalPlanNote": "监护、降氨、抗感染、纠正凝血；完善感染灶评估",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编；公开站未能 curl 核实，不伪造已核实链接"
      },
      "sourceNote": "教学改编；公开站未能 curl 核实，不伪造已核实链接"
    },
    {
      "id": "hep_cholangitis_01",
      "department": "hepatobiliary",
      "title": "右上腹痛发热黄疸",
      "sex": "female",
      "ageRange": [
        50,
        65
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "胆管炎",
      "initialComplexity": -70,
      "initialFace": "F6",
      "chiefComplaint": "「右上腹痛，还发黄、发烧。」",
      "medicalRecord": "女 58 岁。胆囊结石史。体温 38.9℃，巩膜黄染。",
      "patientStatement": "「痛起来钻心，小便深黄，有点冷。」",
      "physicalExam": "右上腹压痛，Murphy 征可阳性。",
      "faceProgression": [
        "F6",
        "F7",
        "F5"
      ],
      "complexityProgression": [
        -70,
        -82,
        -58
      ],
      "labelProgression": [
        "胆管炎",
        "急性胆管炎",
        "胆管炎改善"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "hepatic",
          "result": "胆红素升高",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "us_abd",
          "result": "胆管扩张可能",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "cholangitis",
          "label": "急性胆管炎",
          "correct": true,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "hepatitis",
          "label": "急性肝炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "pud",
          "label": "消化性溃疡",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "ap",
          "label": "急性胰腺炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "chole",
          "label": "急性胆囊炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        }
      ],
      "correctDiagnosisId": "cholangitis",
      "correctDrugIds": [
        "ceftriaxone",
        "ns_iv"
      ],
      "decoyDrugIds": [
        "omeprazole",
        "metformin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump"
      ],
      "handoffTip": "抗感染，评估胆道减压。",
      "deteriorationStep": -12,
      "deteriorationInterval": 40,
      "baseCaseId": "hep_cholangitis_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族，已婚，退休；本人陈述",
        "chiefComplaintFormal": "右上腹痛伴发热、皮肤黄染 1 天",
        "presentIllness": "胆囊结石病史多年。昨日起右上腹持续性疼痛，伴寒战发热，尿色加深，家属发现巩膜黄染，急诊就诊。有恶心，无咖啡样呕吐。",
        "pastHistory": "胆囊结石；否认肝炎肝硬化；阑尾切除史 10 年前",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "无吸烟；偶饮酒",
        "maritalObstetricHistory": "已婚，已绝经",
        "familyHistory": "否认胆道疾病家族聚集",
        "physicalExam": "T 38.9℃ P 110 次/分 R 22 次/分 BP 100/60 mmHg。巩膜黄染；右上腹压痛，Murphy 征阳性；无腹膜炎板状腹。",
        "specialtyExam": "肝胆专科：肝区叩痛轻阳性",
        "auxExamsOnArrival": "「血常规白细胞升高；腹部超声示胆管扩张可能」",
        "preArrivalImpression": "腹痛发热待查（胆道感染？）",
        "arrivalPlanNote": "抗感染评估、补液、完善肝胆影像，必要时外科/介入协助",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "hep_cholangitis_septic_01",
      "department": "hepatobiliary",
      "title": "寒战高热黄疸休克前",
      "sex": "female",
      "ageRange": [
        50,
        75
      ],
      "critical": true,
      "needsAdmission": true,
      "initialLabel": "寒战高热黄疸休克前",
      "initialComplexity": -90,
      "initialFace": "F6",
      "chiefComplaint": "「发冷发烧，眼睛黄，右上腹痛得厉害。」",
      "medicalRecord": "Charcot 三联征起病，到院寒战高热、黄疸、右上腹痛，血压偏低，符合重症胆管炎倾向。",
      "patientStatement": "「冷得发抖，肚子疼，尿也黄。」",
      "physicalExam": "T 39.2℃ P 120 次/分 R 24 次/分 BP 85/50 mmHg。巩膜黄染，右上腹压痛反跳痛可有。",
      "faceProgression": [
        "F6",
        "F7",
        "F9"
      ],
      "complexityProgression": [
        -90,
        -82,
        -55
      ],
      "labelProgression": [
        "寒战高热黄疸休克前",
        "重症胆管炎",
        "胆管炎控制"
      ],
      "exams": [
        {
          "id": "cbc",
          "result": "白细胞显著升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "hepatic",
          "result": "胆红素与 ALP/GGT 升高倾向",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "crp",
          "result": "明显升高",
          "displayName": "C反应蛋白（CRP）",
          "timeCost": 15
        },
        {
          "id": "us_abd",
          "result": "胆管扩张/结石倾向",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        },
        {
          "id": "abd_ct",
          "result": "胆道梗阻感染评估",
          "displayName": "腹部计算机断层扫描（腹部 CT）",
          "timeCost": 30
        },
        {
          "id": "culture_blood",
          "result": "血培养送检",
          "displayName": "血培养（血培养）",
          "timeCost": 30
        }
      ],
      "diagnosisOptions": [
        {
          "id": "asc_septic",
          "label": "急性胆管炎（重症/脓毒症倾向）",
          "correct": true,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "acute_cholecystitis",
          "label": "急性胆囊炎",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "hepatitis_acute",
          "label": "急性肝炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "pancreatitis",
          "label": "急性胰腺炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "pyelo",
          "label": "急性肾盂肾炎",
          "correct": false,
          "primaryDept": "nephrology"
        }
      ],
      "correctDiagnosisId": "asc_septic",
      "correctDrugIds": [
        "piperacillin_tazo",
        "ns_iv",
        "norepi_iv"
      ],
      "decoyDrugIds": [
        "morphine_inj",
        "metformin",
        "warfarin"
      ],
      "correctDeviceIds": [
        "monitor_multi",
        "infusion_pump",
        "oxygen_therapy"
      ],
      "handoffTip": "早期抗菌与循环支持；评估急诊胆道减压/ERCP 会诊。",
      "deteriorationStep": -15,
      "deteriorationInterval": 30,
      "baseCaseId": "hep_cholangitis_septic_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "女，汉族；病史由本人陈述",
        "chiefComplaintFormal": "寒战高热伴右上腹痛、黄疸 1 天",
        "presentIllness": "突发寒战高热，右上腹痛，皮肤巩膜黄染加重，到院时血压偏低。",
        "pastHistory": "可有胆囊结石史（教学）",
        "allergyHistory": "否认",
        "personalHistory": "无特殊",
        "maritalObstetricHistory": "已婚；已绝经（教学设定）",
        "familyHistory": "否认",
        "physicalExam": "高热，黄疸，右上腹压痛，低血压心动过速",
        "specialtyExam": "肝胆：胆道感染重症征象",
        "auxExamsOnArrival": "急诊「白细胞升高；超声胆管扩张（教学）」",
        "preArrivalImpression": "发热黄疸腹痛待查（胆管炎？）",
        "arrivalPlanNote": "液体复苏、抗菌、监护，评估胆道减压",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学改编，非公开原始病例"
      },
      "sourceNote": "教学改编，非公开原始病例"
    },
    {
      "id": "hep_enceph_01",
      "department": "hepatobiliary",
      "title": "肝硬化意识改变",
      "sex": "male",
      "ageRange": [
        50,
        70
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "意识障碍",
      "initialComplexity": -75,
      "initialFace": "F6",
      "chiefComplaint": "家属：「这两天认不清人，手抖。」",
      "medicalRecord": "肝硬化失代偿、腹水史。",
      "patientStatement": "「我没事……回家……」",
      "physicalExam": "扑翼样震颤，定向力差。",
      "faceProgression": [
        "F6",
        "F7",
        "F5"
      ],
      "complexityProgression": [
        -75,
        -84,
        -55
      ],
      "labelProgression": [
        "意识障碍",
        "肝性脑病",
        "脑病缓解"
      ],
      "exams": [
        {
          "id": "glu",
          "result": "排除低血糖",
          "displayName": "血糖（Glu）",
          "timeCost": 5
        },
        {
          "id": "cmp",
          "result": "注意电解质",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        },
        {
          "id": "hepatic",
          "result": "肝功异常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "he",
          "label": "肝性脑病",
          "correct": true,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "stroke",
          "label": "脑卒中",
          "correct": false,
          "primaryDept": "neurology"
        },
        {
          "id": "withdrawal",
          "label": "酒精戒断",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "delirium",
          "label": "谵妄待查",
          "correct": false,
          "primaryDept": "psychiatry"
        },
        {
          "id": "hypogly",
          "label": "低血糖",
          "correct": false,
          "primaryDept": "endocrinology"
        }
      ],
      "correctDiagnosisId": "he",
      "correctDrugIds": [
        "lactulose"
      ],
      "decoyDrugIds": [
        "clonazepam",
        "diazepam_iv"
      ],
      "correctDeviceIds": [
        "monitor_multi"
      ],
      "handoffTip": "降血氨，避免镇静。",
      "deteriorationStep": -12,
      "deteriorationInterval": 45,
      "baseCaseId": "hep_enceph_01",
      "canBecomeCritical": true,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族，已婚；病史以家属为主",
        "chiefComplaintFormal": "意识改变、双手扑翼样震颤 2 天",
        "presentIllness": "乙肝后肝硬化失代偿、腹水史。近 2 日睡眠昼夜颠倒，今日呼之能应但不认人，双手抖动。近期便秘，可能进食蛋白偏多。无明确头部外伤。",
        "pastHistory": "肝硬化失代偿、腹水；食管静脉曲张史；否认脑卒中",
        "allergyHistory": "否认",
        "personalHistory": "既往长期饮酒已戒 3 年",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认",
        "physicalExam": "定向力差；扑翼样震颤阳性；腹膨隆移动性浊音阳性；双下肢水肿",
        "specialtyExam": "神经系统：颈软，病理征阴性（教学简化）",
        "auxExamsOnArrival": "「血糖正常；血氨升高（若有）」",
        "preArrivalImpression": "意识障碍待查（肝性脑病？卒中？）",
        "arrivalPlanNote": "生命体征监护，通便降氨评估，避免盲目镇静",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "hep_gallstone_01",
      "department": "hepatobiliary",
      "title": "右上腹痛",
      "sex": "female",
      "ageRange": [
        34,
        45
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "右上腹痛",
      "initialComplexity": -28,
      "initialFace": "F2",
      "chiefComplaint": "「吃油腻的又疼，扯到后背。」",
      "medicalRecord": "女，约 34–45 岁。脂餐后右上腹绞痛向肩背放射。",
      "patientStatement": "「一吃红烧肉就疼。」",
      "physicalExam": "T 36.8℃ P 84 次/分 R 18 次/分 BP 122/76 mmHg。右上腹轻压痛，Murphy 征可阳性。",
      "faceProgression": [
        "F2",
        "F1",
        "F2"
      ],
      "complexityProgression": [
        -28,
        -22,
        -30
      ],
      "labelProgression": [
        "右上腹痛",
        "症状性胆囊结石",
        "胆囊结石"
      ],
      "exams": [
        {
          "id": "us_abd",
          "result": "胆囊结石",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "白细胞可轻度升高",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "hepatic",
          "result": "可轻度异常",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "ecg",
          "result": "大致正常",
          "displayName": "心电图（ECG）",
          "timeCost": 10
        },
        {
          "id": "amy",
          "result": "大致正常",
          "displayName": "血淀粉酶（AMY）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "gallstone",
          "label": "症状性胆囊结石",
          "correct": true,
          "primaryDept": "general_surgery"
        },
        {
          "id": "pud",
          "label": "消化性溃疡",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "gastritis",
          "label": "慢性胃炎",
          "correct": false,
          "primaryDept": "gastroenterology"
        },
        {
          "id": "ua_angina",
          "label": "不稳定心绞痛",
          "correct": false,
          "primaryDept": "cardiology"
        },
        {
          "id": "choledocholith",
          "label": "胆总管结石",
          "correct": false,
          "primaryDept": "hepatobiliary"
        }
      ],
      "correctDiagnosisId": "gallstone",
      "correctDrugIds": [
        "omeprazole"
      ],
      "decoyDrugIds": [
        "nitroglycerin",
        "ibuprofen"
      ],
      "correctDeviceIds": [
        "portable_us"
      ],
      "handoffTip": "超声关键；确认外科向诊断后可会诊。",
      "deteriorationStep": -6,
      "deteriorationInterval": 60,
      "baseCaseId": "hep_gallstone_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "反复脂餐后右上腹痛 1 月",
        "presentIllness": "1 月前进食高脂餐后出现右上腹胀痛，可放射至肩背，伴恶心，持续数小时后自行缓解。其后多次类似发作，与油腻饮食相关。无发热、无黄疸。",
        "pastHistory": "剖宫产史；体检曾提示脂肪肝；否认肝炎肝硬化",
        "allergyHistory": "否认药物及食物过敏史",
        "personalHistory": "无吸烟；无饮酒；职员",
        "maritalObstetricHistory": "已婚；月经史：周期大致规律，近期无异常阴道流血（教学设定）",
        "familyHistory": "母亲高血压冠心病；父亲肺气肿",
        "physicalExam": "T 36.7℃ P 77 次/分 R 16 次/分 BP 122/68 mmHg。体型偏胖，巩膜无黄染。腹软，右上腹深压痛，Murphy 征阴性。",
        "specialtyExam": "肝胆：无腹膜炎体征",
        "auxExamsOnArrival": "血常规大致正常；尿常规正常",
        "preArrivalImpression": "腹痛待查（胆囊？胃？）",
        "arrivalPlanNote": "建议腹部超声与心电图等检查后进一步诊治",
        "recordSignedBy": "门诊医师（系统）",
        "sourceNote": "改编自公开标准化病人「消化系统病例标准化病人——胆囊结石」（重庆医科大学），已去标识"
      },
      "sourceNote": "改编自公开标准化病人「消化系统病例标准化病人——胆囊结石」（重庆医科大学），已去标识"
    },
    {
      "id": "hep_hbv_flare_01",
      "department": "hepatobiliary",
      "title": "乏力纳差黄疸",
      "sex": "male",
      "ageRange": [
        30,
        50
      ],
      "critical": false,
      "needsAdmission": true,
      "initialLabel": "乏力纳差黄疸",
      "initialComplexity": -48,
      "initialFace": "F4",
      "chiefComplaint": "「眼睛黄了，浑身没劲。」",
      "medicalRecord": "男，慢乙肝史；乏力纳差伴巩膜黄染。",
      "patientStatement": "「以前乙肝没管，这次黄得吓人。」",
      "physicalExam": "T 36.9℃ P 78 次/分 R 18 次/分 BP 118/72 mmHg。巩膜黄染，肝区轻叩痛。",
      "faceProgression": [
        "F4",
        "F5",
        "F3"
      ],
      "complexityProgression": [
        -48,
        -56,
        -40
      ],
      "labelProgression": [
        "乏力纳差黄疸",
        "慢性乙肝活动",
        "乙肝活动"
      ],
      "exams": [
        {
          "id": "hepatic",
          "result": "转氨酶与胆红素升高",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "cbc",
          "result": "大致正常",
          "displayName": "血常规（CBC）",
          "timeCost": 15
        },
        {
          "id": "coag",
          "result": "注意 INR",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        },
        {
          "id": "us_abd",
          "result": "肝脏回声改变可有",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        },
        {
          "id": "cmp",
          "result": "大致正常",
          "displayName": "电解质面板（电解质）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "hbv_flare",
          "label": "慢性乙型肝炎活动",
          "correct": true,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "drug_liver",
          "label": "药物性肝损伤",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "alcoholic_hep",
          "label": "酒精性肝炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "obstructive_j",
          "label": "梗阻性黄疸",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "aih",
          "label": "自身免疫性肝炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        }
      ],
      "correctDiagnosisId": "hbv_flare",
      "correctDrugIds": [
        "entecavir"
      ],
      "decoyDrugIds": [
        "acetaminophen",
        "atorvastatin"
      ],
      "correctDeviceIds": [
        "monitor_multi"
      ],
      "handoffTip": "抗病毒与肝功/凝血监测。",
      "deteriorationStep": -10,
      "deteriorationInterval": 45,
      "baseCaseId": "hep_hbv_flare_01",
      "canBecomeCritical": false,
      "chartType": "admission",
      "formalChart": {
        "demographics": "男，汉族；病史由本人陈述",
        "chiefComplaintFormal": "乏力、纳差伴尿黄 10 天",
        "presentIllness": "慢性乙肝病史多年，近 10 天明显乏力、食欲下降，尿色加深，皮肤轻度发黄。无意识障碍、无呕血黑便。",
        "pastHistory": "慢性乙型肝炎；否认肝硬化失代偿史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "偶饮酒已戒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "否认肝癌家族聚集",
        "physicalExam": "T 36.9℃ P 88 次/分 R 18 次/分 BP 118/72 mmHg。巩膜轻度黄染，肝区轻叩痛，腹软无移动性浊音，扑翼样震颤阴性。",
        "specialtyExam": "肝病专科：未见明显肝掌蜘蛛痣",
        "auxExamsOnArrival": "外院「转氨酶明显升高；乙肝病毒标志阳性」",
        "preArrivalImpression": "肝功能异常待查，病毒性肝炎活动？",
        "arrivalPlanNote": "完善肝功、凝血、腹部超声；评估抗病毒与保肝【审】",
        "recordSignedBy": "急诊医师（系统）",
        "sourceNote": "教学虚构"
      },
      "sourceNote": "教学虚构"
    },
    {
      "id": "hep_dili_01",
      "department": "hepatobiliary",
      "title": "服中药偏方后尿黄乏力",
      "sex": "female",
      "ageRange": [
        38,
        58
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "药源性肝损伤",
      "initialComplexity": -32,
      "initialFace": "F3",
      "chiefComplaint": "「吃了一个月祛风湿中药偏方，这两周小便像浓茶一样黄，人乏力没胃口。」",
      "medicalRecord": "因关节酸痛自服不明成分草药偏方 1 个月，近 2 周乏力纳差、尿黄伴轻度巩膜黄染；ALT 320 U/L、AST 240 U/L、TBil 58 μmol/L，乙丙肝阴性，凝血正常，RUCAM 评分支持药物性肝损伤。",
      "patientStatement": "「听说纯中药没副作用才吃的，没想到把肝指标吃高这么多，现在赶紧停了还来得及吗？」",
      "physicalExam": "T 36.5℃ P 76 次/分 R 16 次/分 BP 118/74 mmHg。神清，皮肤巩膜轻度黄染，无肝掌蜘蛛痣，腹软无压痛，肝脾未触及，无腹水。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -32,
        -18,
        -46
      ],
      "labelProgression": [
        "药源性肝损伤",
        "药物性肝损伤（DILI）",
        "黄疸加重"
      ],
      "exams": [
        {
          "id": "hepatic",
          "result": "ALT 320 U/L，AST 240 U/L，TBil 58 μmol/L，ALP 148 U/L（肝细胞损伤型）",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "coag",
          "result": "INR 1.05，PTA 90%（暂无急性肝衰竭倾向）",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        },
        {
          "id": "us_abd",
          "result": "肝脏形态大小正常，肝内外胆管未见扩张及结石",
          "displayName": "腹部超声检查（腹部 US）",
          "timeCost": 20
        },
        {
          "id": "ana",
          "result": "自身免疫性肝病抗体谱阴性",
          "displayName": "抗核抗体（ANA）",
          "timeCost": 25
        }
      ],
      "diagnosisOptions": [
        {
          "id": "dili",
          "label": "药物性肝损伤（DILI，中度）",
          "correct": true,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "chb_dili",
          "label": "慢性乙型肝炎活动",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "pbc_dili",
          "label": "原发性胆汁性胆管炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "cholangitis_dili",
          "label": "急性梗阻性化脓性胆管炎",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "aclf_dili",
          "label": "急性肝衰竭伴肝性脑病",
          "correct": false,
          "primaryDept": "hepatobiliary"
        }
      ],
      "correctDiagnosisId": "dili",
      "correctDrugIds": [
        "polyene_phosphatidyl",
        "ursodeoxycholic"
      ],
      "decoyDrugIds": [
        "acetaminophen",
        "rifampicin"
      ],
      "correctDeviceIds": [],
      "handoffTip": "DILI 处理首要原则是立即停用可疑损肝药物/偏方（RUCAM 评估因果关系），予多烯磷脂酰胆碱/熊去氧胆酸保肝退黄，严禁再用对乙酰氨基酚或利福平等肝毒药并随访凝血防肝衰。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "hep_dili_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "自服中药偏方 1 月，乏力、纳差伴尿黄 2 周",
        "presentIllness": "1 月前因膝关节酸痛自行服用成分不明祛风湿草药偏方，2 周前出现乏力、厌油纳差及尿色如浓茶，无发热腹痛。外院查肝酶及胆红素显著升高，病毒性肝炎指标阴性，RUCAM 评估为很可能 DILI。",
        "pastHistory": "否认乙肝、丙肝及饮酒史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒，近期服用不明成分草药",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.5℃ P 76 次/分 BP 118/74 mmHg。皮肤巩膜轻度黄染，腹平软无压痛，Murphy 征（-），无扑翼样震颤。",
        "specialtyExam": "肝胆内科：典型中度药物性肝损伤，凝血正常暂未达肝衰竭",
        "auxExamsOnArrival": "ALT 320 U/L，AST 240 U/L，TBil 58 μmol/L，INR 1.05，腹部超声排胆道梗阻，病毒及自免抗体阴性",
        "preArrivalImpression": "药物性肝损伤（DILI，草药相关，中度）",
        "arrivalPlanNote": "立即永久停用一切可疑草药及保健品；予多烯磷脂酰胆碱联合熊去氧胆酸抗炎保肝退黄，禁用肝毒性药物，每周监测肝功与 INR 防进展为急性肝衰竭【审】",
        "recordSignedBy": "肝胆内科门诊医师（系统）",
        "sourceNote": "改编自《中国药物性肝损伤诊治指南（2023）》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《中国药物性肝损伤诊治指南（2023）》公开临床教学病例，已去标识"
    },
    {
      "id": "hep_pbc_01",
      "department": "hepatobiliary",
      "title": "中年女性乏力黄疸皮肤瘙痒",
      "sex": "female",
      "ageRange": [
        44,
        62
      ],
      "critical": false,
      "needsAdmission": false,
      "initialLabel": "胆汁淤积伴瘙痒",
      "initialComplexity": -34,
      "initialFace": "F3",
      "chiefComplaint": "「这两个月浑身痒得晚上睡不着，眼白和小便都发黄，查肝功说碱性磷酸酶特别高。」",
      "medicalRecord": "中年女性，乏力、皮肤顽固性瘙痒伴轻中度黄疸 2 月，无腹痛发热；ALP、GGT 显著升高（3–5 倍 ULN），抗线粒体抗体 AMA-M2 强阳性，MRCP 排胆道梗阻。",
      "patientStatement": "「腿和胳膊挠得到处是血道子，拍了磁共振说胆管没堵也没石头，怎么还发黄？」",
      "physicalExam": "T 36.5℃ P 78 次/分 R 16 次/分 BP 118/74 mmHg。皮肤及巩膜轻中度黄染，四肢可见多处抓痕，腹软无压痛，Murphy 征阴性，肝脾未及。",
      "faceProgression": [
        "F3",
        "F2",
        "F4"
      ],
      "complexityProgression": [
        -34,
        -22,
        -46
      ],
      "labelProgression": [
        "胆汁淤积伴瘙痒",
        "原发性胆汁性胆管炎",
        "胆汁淤积加重"
      ],
      "exams": [
        {
          "id": "hepatic",
          "result": "ALP 345 U/L（>3×ULN），GGT 480 U/L，TBil 68 μmol/L，DBil 46 μmol/L",
          "displayName": "肝功能（肝功）",
          "timeCost": 20
        },
        {
          "id": "ana",
          "result": "ANA 1:320（核颗粒型），抗线粒体抗体 AMA-M2 强阳性",
          "displayName": "抗核抗体（ANA）",
          "timeCost": 25
        },
        {
          "id": "mrcp",
          "result": "肝内外胆管未见扩张、结石或占位梗阻（排除胆道梗阻）",
          "displayName": "磁共振胰胆管成像（MRCP）",
          "timeCost": 30
        },
        {
          "id": "coag",
          "result": "INR 1.08（凝血功能尚正常）",
          "displayName": "凝血功能（凝血）",
          "timeCost": 20
        }
      ],
      "diagnosisOptions": [
        {
          "id": "pbc",
          "label": "原发性胆汁性胆管炎（PBC）",
          "correct": true,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "choledocholithiasis",
          "label": "胆总管结石梗阻性黄疸",
          "correct": false,
          "primaryDept": "general_surgery"
        },
        {
          "id": "chb_jaundice",
          "label": "慢性乙型肝炎急性发作",
          "correct": false,
          "primaryDept": "hepatobiliary"
        },
        {
          "id": "urticaria_itch",
          "label": "慢性荨麻疹",
          "correct": false,
          "primaryDept": "dermatology"
        },
        {
          "id": "dili_only",
          "label": "对乙酰氨基酚急性中毒性肝衰",
          "correct": false,
          "primaryDept": "hepatobiliary"
        }
      ],
      "correctDiagnosisId": "pbc",
      "correctDrugIds": [
        "ursodeoxycholic"
      ],
      "decoyDrugIds": [
        "acetaminophen",
        "rifampicin"
      ],
      "correctDeviceIds": [],
      "handoffTip": "中年女性+瘙痒+ALP/GGT 显著升高+AMA-M2 阳性且 MRCP 排梗阻即可确诊 PBC；一线终身规范口服熊去氧胆酸（UDCA），避免肝毒性药物。",
      "deteriorationStep": -8,
      "deteriorationInterval": 55,
      "baseCaseId": "hep_pbc_01",
      "canBecomeCritical": false,
      "chartType": "outpatient",
      "formalChart": {
        "chiefComplaintFormal": "乏力、皮肤瘙痒伴尿黄、目黄 2 个月",
        "presentIllness": "2 个月前起渐进性全身皮肤瘙痒（夜间加重）、乏力及尿色深黄，无发热寒战、无右上腹绞痛、无陶土便。查 ALP、GGT 显著升高，AMA-M2 强阳性，MRCP 未见肝内外胆管扩张梗阻。",
        "pastHistory": "否认乙肝丙肝病史及近期肝毒药物/偏方服药史",
        "allergyHistory": "否认药物过敏",
        "personalHistory": "不吸烟，不饮酒",
        "maritalObstetricHistory": "已婚已育",
        "familyHistory": "无特殊",
        "physicalExam": "T 36.5℃ P 78 次/分 BP 118/74 mmHg。皮肤巩膜中度黄染，四肢多处抓痕，腹平软，Murphy 征（-），无腹水征。",
        "specialtyExam": "肝胆内科：典型肝内胆汁淤积表现，满足 PBC 指南 3 条中 2 条确诊标准",
        "auxExamsOnArrival": "ALP 345 U/L，GGT 480 U/L，TBil 68 μmol/L，AMA-M2（+++），MRCP 排大胆管梗阻",
        "preArrivalImpression": "原发性胆汁性胆管炎（PBC）",
        "arrivalPlanNote": "一线予熊去氧胆酸（UDCA 13–15 mg/kg/d）长期规范口服改善胆汁淤积并延缓肝纤维化，忌肝毒药，每 3–6 月评估生化应答【审】",
        "recordSignedBy": "肝胆内科门诊医师（系统）",
        "sourceNote": "改编自《原发性胆汁性胆管炎诊疗指南》公开临床教学病例，已去标识"
      },
      "sourceNote": "改编自《原发性胆汁性胆管炎诊疗指南》公开临床教学病例，已去标识"
    }
  ]
};
