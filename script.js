document.addEventListener('DOMContentLoaded', () => {

    // دالة الخلط
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // بنك الأسئلة (مع الترجمة المضافة)
    // (تعديل) بنك الأسئلة باللغة الإنجليزية مع الترجمة العربية المضافة
    const questionBank = {
        easy: [
            {
                question: "What is the main organ for pumping blood in the body?",
                arQuestion: "ما هو العضو الرئيسي لضخ الدم في الجسم؟",
                options: ["Lung", "Heart", "Liver", "Brain"],
                arOptions: ["الرئة", "القلب", "الكبد", "الدماغ"],
                correctAnswer: "Heart"
            },
            {
                question: "How many bones are in the adult human body?",
                arQuestion: "كم عدد العظام في جسم الإنسان البالغ؟",
                options: ["206", "300", "150", "250"],
                arOptions: ["206", "300", "150", "250"],
                correctAnswer: "206"
            },
            {
                question: "What gas do humans need for breathing?",
                arQuestion: "ما هو الغاز الذي يحتاجه الإنسان للتنفس؟",
                options: ["Nitrogen", "Carbon Dioxide", "Oxygen", "Hydrogen"],
                arOptions: ["النيتروجين", "ثاني أكسيد الكربون", "الأكسجين", "الهيدروجين"],
                correctAnswer: "Oxygen"
            },
            {
                question: "What is the normal human body temperature (in Celsius)?",
                arQuestion: "ما هي درجة حرارة الجسم الطبيعية للإنسان (بالدرجة المئوية)؟",
                options: ["36.5 - 37.5", "38.0 - 39.0", "35.0 - 36.0", "39.5 - 40.5"],
                arOptions: ["36.5 - 37.5", "38.0 - 39.0", "35.0 - 36.0", "39.5 - 40.5"],
                correctAnswer: "36.5 - 37.5"
            },
            {
                question: "Where is food primarily digested?",
                arQuestion: "أين يتم هضم الطعام بشكل رئيسي؟",
                options: ["Mouth", "Esophagus", "Stomach", "Small Intestine"],
                arOptions: ["الفم", "المريء", "المعدة", "الأمعاء الدقيقة"],
                correctAnswer: "Small Intestine"
            },
            {
                question: "What is the largest organ in the human body?",
                arQuestion: "ما هو أكبر عضو في جسم الإنسان؟",
                options: ["Liver", "Brain", "Skin", "Heart"],
                arOptions: ["الكبد", "الدماغ", "الجلد", "القلب"],
                correctAnswer: "Skin"
            },
            {
                question: "What substance gives blood its red color?",
                arQuestion: "ما هي المادة التي تعطي الدم لونه الأحمر؟",
                options: ["Plasma", "Platelets", "Hemoglobin", "White Blood Cells"],
                arOptions: ["البلازما", "الصفائح الدموية", "الهيموجلوبين", "خلايا الدم البيضاء"],
                correctAnswer: "Hemoglobin"
            },
            {
                question: "What is the main function of the kidneys?",
                arQuestion: "ما هي وظيفة الكلى الرئيسية؟",
                options: ["Digesting food", "Pumping blood", "Filtering waste from blood", "Thinking"],
                arOptions: ["هضم الطعام", "ضخ الدم", "تنقية الدم من الفضلات", "التفكير"],
                correctAnswer: "Filtering waste from blood"
            },
            {
                question: "What is the medical term for 'high blood pressure'?",
                arQuestion: "ما هو المصطلح الطبي لـ 'ارتفاع ضغط الدم'؟",
                options: ["Anemia", "Hypertension", "Diabetes", "Hypotension"],
                arOptions: ["فقر الدم", "فرط التوتر الشرياني", "السكري", "انخفاض التوتر"],
                correctAnswer: "Hypertension"
            },
            {
                question: "What does a Stethoscope measure?",
                arQuestion: "ماذا يقيس جهاز السماعة الطبية (Stethoscope)؟",
                options: ["Temperature", "Body sounds (heart and lungs)", "Sugar level", "Body weight"],
                arOptions: ["درجة الحرارة", "أصوات الجسم (القلب والرئتين)", "مستوى السكر", "وزن الجسم"],
                correctAnswer: "Body sounds (heart and lungs)"
            },
            {
                question: "What vitamin do we get from sunlight?",
                arQuestion: "ما هو الفيتامين الذي نحصل عليه من أشعة الشمس؟",
                options: ["Vitamin C", "Vitamin A", "Vitamin D", "Vitamin B12"],
                arOptions: ["فيتامين C", "فيتامين A", "فيتامين D", "فيتامين B12"],
                correctAnswer: "Vitamin D"
            },
            {
                question: "Which organ produces insulin?",
                arQuestion: "ما هو العضو الذي ينتج الأنسولين؟",
                options: ["Liver", "Pancreas", "Stomach", "Spleen"],
                arOptions: ["الكبد", "البنكرياس", "المعدة", "الطحال"],
                correctAnswer: "Pancreas"
            },
            {
                question: "What is the general term for memory loss?",
                arQuestion: "ما هو المصطلح العام لفقدان الذاكرة؟",
                options: ["Insomnia", "Anorexia", "Amnesia", "Depression"],
                arOptions: ["الأرق", "فقدان الشهية", "فقدان الذاكرة (Amnesia)", "الاكتئاب"],
                correctAnswer: "Amnesia"
            },
            {
                question: "What is the clear fluid surrounding the brain and spinal cord?",
                arQuestion: "ما هو السائل الشفاف الذي يحيط بالدماغ والحبل الشوكي؟",
                options: ["Blood", "Lymph", "Cerebrospinal Fluid (CSF)", "Bile"],
                arOptions: ["الدم", "الليمف", "السائل النخاعي (CSF)", "العصارة الصفراوية"],
                correctAnswer: "Cerebrospinal Fluid (CSF)"
            },
            {
                question: "What medical specialty deals with children's health?",
                arQuestion: "ما هو التخصص الطبي الذي يهتم بصحة الأطفال؟",
                options: ["Ophthalmology", "Cardiology", "Pediatrics", "Neurology"],
                arOptions: ["طب العيون", "طب القلب", "طب الأطفال", "طب الأعصاب"],
                correctAnswer: "Pediatrics"
            },
            {
                question: "What is the Humerus?",
                arQuestion: "ما هو العضد؟",
                options: ["Femur (thigh bone)", "Upper arm bone", "Tibia (shin bone)", "Clavicle (collarbone)"],
                arOptions: ["عظم الفخذ", "عظم الذراع العلوي", "عظم الساق", "عظم الترقوة"],
                correctAnswer: "Upper arm bone"
            },
            {
                question: "What is the process of stopping bleeding called?",
                arQuestion: "ما هي العملية التي يتم فيها إيقاف النزيف؟",
                options: ["Respiration", "Blood Clotting (Hemostasis)", "Digestion", "Metabolism"],
                arOptions: ["التنفس", "تخثر الدم", "الهضم", "التمثيل الغذائي"],
                correctAnswer: "Blood Clotting (Hemostasis)"
            },
            {
                question: "What is another name for red blood cells?",
                arQuestion: "ما هو الاسم الآخر لخلايا الدم الحمراء؟",
                options: ["Leukocytes", "Erythrocytes", "Plasma", "Platelets"],
                arOptions: ["الكريات البيض", "الكريات الحمر", "البلازما", "الصفائح"],
                correctAnswer: "Erythrocytes"
            },
            {
                question: "Which organ stores bile?",
                arQuestion: "ما هو العضو الذي يخزن العصارة الصفراوية؟",
                options: ["Liver", "Stomach", "Gallbladder", "Spleen"],
                arOptions: ["الكبد", "المعدة", "المرارة", "الطحال"],
                correctAnswer: "Gallbladder"
            },
            {
                question: "What is a vaccine?",
                arQuestion: "ما هو اللقاح؟",
                options: ["A cancer treatment", "An antibiotic", "A substance that stimulates immunity against a specific disease", "A pain reliever"],
                arOptions: ["علاج للسرطان", "مضاد حيوي", "مادة تحفز المناعة ضد مرض معين", "مسكن للألم"],
                correctAnswer: "A substance that stimulates immunity against a specific disease"
            },
            {
                question: "What is 'local anesthesia'?",
                arQuestion: "ما هو 'التخدير الموضعي'؟",
                options: ["Anesthesia of the entire body", "Anesthesia of a specific part of the body", "Deep sleep", "Only pain relief"],
                arOptions: ["تخدير الجسم بالكامل", "تخدير جزء معين من الجسم", "النوم العميق", "تسكين الألم فقط"],
                correctAnswer: "Anesthesia of a specific part of the body"
            },
            {
                question: "What gas do we exhale when we breathe out?",
                arQuestion: "ما هو الغاز الذي نخرجه عند الزفير؟",
                options: ["Oxygen", "Hydrogen", "Nitrogen", "Carbon Dioxide"],
                arOptions: ["الأكسجين", "الهيدروجين", "النيتروجين", "ثاني أكسيد الكربون"],
                correctAnswer: "Carbon Dioxide"
            },
            {
                question: "What is Anemia?",
                arQuestion: "ما هو فقر الدم (Anemia)؟",
                options: ["Increase in red blood cells", "Lack of red blood cells or hemoglobin", "Weight gain", "High blood pressure"],
                arOptions: ["زيادة خلايا الدم الحمراء", "نقص خلايا الدم الحمراء أو الهيموجلوبين", "زيادة الوزن", "ارتفاع ضغط الدم"],
                correctAnswer: "Lack of red blood cells or hemoglobin"
            },
            {
                question: "Which organ is responsible for balance in the body?",
                arQuestion: "ما هو العضو المسؤول عن التوازن في الجسم؟",
                options: ["The eye", "The inner ear", "The nose", "The tongue"],
                arOptions: ["العين", "الأذن الداخلية", "الأنف", "اللسان"],
                correctAnswer: "The inner ear"
            },
            {
                question: "What is the fastest human sense?",
                arQuestion: "ما هو أسرع الحواس لدى الإنسان؟",
                options: ["Sight", "Smell", "Hearing", "Touch"],
                arOptions: ["النظر", "الشم", "السمع", "اللمس"],
                correctAnswer: "Touch"
            }
        ],
        medium: [
            {
                question: "What is 'General Anesthesia'?",
                arQuestion: "ما هو 'التخدير العام' (General Anesthesia)؟",
                options: ["Temporary loss of consciousness with pain relief", "Anesthesia of the legs only", "An injection in the back", "A nasal spray"],
                arOptions: ["فقدان الوعي المؤقت مع تسكين الألم", "تخدير الساقين فقط", "حقنة في الظهر", "بخاخ للأنف"],
                correctAnswer: "Temporary loss of consciousness with pain relief"
            },
            {
                question: "What device is used to measure blood pressure?",
                arQuestion: "ما هو الجهاز المستخدم لقياس ضغط الدم؟",
                options: ["Thermometer", "Sphygmomanometer", "Stethoscope", "ECG machine"],
                arOptions: ["مقياس الحرارة", "مقياس ضغط الدم (Sphygmomanometer)", "السماعة الطبية", "جهاز تخطيط القلب"],
                correctAnswer: "Sphygmomanometer"
            },
            {
                question: "What does 'ECG' or 'EKG' stand for?",
                arQuestion: "ما هو اختصار 'ECG' أو 'EKG'؟",
                options: ["Electroencephalogram (EEG)", "Electrocardiogram", "Magnetic Resonance Imaging (MRI)", "X-ray"],
                arOptions: ["تخطيط الدماغ الكهربائي", "تخطيط القلب الكهربائي", "صورة الرنين المغناطيسي", "الأشعة السينية"],
                correctAnswer: "Electrocardiogram"
            },
            {
                question: "What is the purpose of 'Endotracheal Intubation' during anesthesia?",
                arQuestion: "ما هو الغرض من 'التنبيب الرغامي' (Intubation) أثناء التخدير؟",
                options: ["To give food", "To secure the airway and breathing", "To draw blood", "To measure temperature"],
                arOptions: ["إعطاء الطعام", "تأمين مجرى الهواء والتنفس", "سحب الدم", "قياس الحرارة"],
                correctAnswer: "To secure the airway and breathing"
            },
            {
                question: "What is an 'Antibiotic'?",
                arQuestion: "ما هو المضاد الحيوي (Antibiotic)؟",
                options: ["A drug to treat viruses", "A drug to treat bacteria", "A pain reliever", "An allergy medication"],
                arOptions: ["دواء لعلاج الفيروسات", "دواء لعلاج البكتيريا", "مسكن للألم", "دواء للحساسية"],
                correctAnswer: "A drug to treat bacteria"
            },
            {
                question: "What is 'Spinal Anesthesia'?",
                arQuestion: "ما هو 'التخدير النصفي' (Spinal Anesthesia)؟",
                options: ["Full sleep", "An injection in the arm", "An injection in the back to numb the lower body", "Local anesthesia for the skin"],
                arOptions: ["النوم الكامل", "حقنة في الذراع", "حقنة في الظهر لتخدير الجزء السفلي", "تخدير موضعي للجلد"],
                correctAnswer: "An injection in the back to numb the lower body"
            },
            {
                question: "What is the 'Recovery Room' (PACU)?",
                arQuestion: "ما هي 'غرفة الإفاقة' (Recovery Room)؟",
                options: ["Patient waiting room", "A place to monitor the patient after surgery", "The operating room", "The doctor's clinic"],
                arOptions: ["غرفة انتظار المرضى", "مكان مراقبة المريض بعد الجراحة", "غرفة العمليات", "عيادة الطبيب"],
                correctAnswer: "A place to monitor the patient after surgery"
            },
            {
                question: "What does a 'Pulse Oximeter' measure?",
                arQuestion: "ماذا يقيس جهاز 'Pulse Oximeter' (مقياس التأكسج النبضي)؟",
                options: ["Blood sugar level", "Oxygen saturation level in the blood", "Blood pressure", "Only heart rate"],
                arOptions: ["مستوى السكر في الدم", "نسبة تشبع الأكسجين في الدم", "ضغط الدم", "عدد ضربات القلب فقط"],
                correctAnswer: "Oxygen saturation level in the blood"
            },
            {
                question: "What is 'Fasting' (NPO) required before surgery?",
                arQuestion: "ما هو 'الصيام' المطلوب قبل الجراحة (NPO)؟",
                options: ["Stopping eating and drinking for a period", "Eating only a light meal", "Drinking water only", "Stopping medication"],
                arOptions: ["التوقف عن الأكل والشرب لفترة", "أكل وجبة خفيفة فقط", "شرب الماء فقط", "التوقف عن الدواء"],
                correctAnswer: "Stopping eating and drinking for a period"
            },
            {
                question: "What is 'Propofol'?",
                arQuestion: "ما هو 'البروبوفول' (Propofol)؟",
                options: ["An antibiotic", "A pain reliever", "A common intravenous anesthetic drug", "A blood pressure medication"],
                arOptions: ["مضاد حيوي", "مسكن ألم", "دواء تخدير وريدي شائع", "دواء للضغط"],
                correctAnswer: "A common intravenous anesthetic drug"
            },
            {
                question: "What medical specialty deals with cancer?",
                arQuestion: "ما هو التخصص الطبي الذي يتعامل مع السرطان؟",
                options: ["Oncology", "Cardiology", "Dermatology", "Neurology"],
                arOptions: ["طب الأورام", "طب القلب", "طب الجلد", "طب الأعصاب"],
                correctAnswer: "Oncology"
            },
            {
                question: "What is 'Appendicitis'?",
                arQuestion: "ما هو 'التهاب الزائدة الدودية' (Appendicitis)؟",
                options: ["Inflammation of the liver", "Inflammation of the pancreas", "Inflammation of the appendix", "Inflammation of the lung"],
                arOptions: ["التهاب في الكبد", "التهاب في البنكرياس", "التهاب في الزائدة الدودية", "التهاب في الرئة"],
                correctAnswer: "Inflammation of the appendix"
            },
            {
                question: "What is 'Cardiopulmonary Resuscitation' (CPR)?",
                arQuestion: "ما هو 'الإنعاش القلبي الرئوي' (CPR)؟",
                options: ["An emergency life-saving procedure", "A heart surgery", "A blood-thinning drug", "An exercise"],
                arOptions: ["إجراء طارئ لإنقاذ الحياة", "عملية جراحية في القلب", "دواء لسيولة الدم", "تمرين رياضي"],
                correctAnswer: "An emergency life-saving procedure"
            },
            {
                question: "What is 'laughing gas' (Nitrous Oxide) used in anesthesia?",
                arQuestion: "ما هو غاز الضحك (أكسيد النيتروز) المستخدم في التخدير؟",
                options: ["A toxic gas", "A weak inhalational anesthetic gas", "Pure oxygen", "A gas to stop bleeding"],
                arOptions: ["غاز سام", "غاز مخدر استنشاقي ضعيف", "أكسجين نقي", "غاز لإيقاف النزيف"],
                correctAnswer: "A weak inhalational anesthetic gas"
            },
            {
                question: "What is a 'Foley Catheter'?",
                arQuestion: "ما هي 'القسطرة البولية' (Foley Catheter)؟",
                options: ["A breathing tube", "A tube to drain urine from the bladder", "A tube to give medicine", "A feeding tube"],
                arOptions: ["أنبوب للتنفس", "أنبوب لتصريف البول من المثانة", "أنبوب لإعطاء الدواء", "أنبوب للتغذية"],
                correctAnswer: "A tube to drain urine from the bladder"
            },
            {
                question: "What is an 'Epidural'?",
                arQuestion: "ما هو 'التخدير فوق الجافية' (Epidural)؟",
                options: ["General anesthesia", "An injection for pain relief (especially childbirth)", "Dental anesthesia", "A topical ointment"],
                arOptions: ["تخدير عام", "حقنة لتسكين الألم (خاصة الولادة)", "تخدير للأسنان", "مرهم موضعي"],
                correctAnswer: "An injection for pain relief (especially childbirth)"
            },
            {
                question: "What is the primary male hormone?",
                arQuestion: "ما هو الهرمون الرئيسي للذكورة؟",
                options: ["Estrogen", "Progesterone", "Testosterone", "Insulin"],
                arOptions: ["الإستروجين", "البروجسترون", "التستوستيرون", "الأنسولين"],
                correctAnswer: "Testosterone"
            },
            {
                question: "What is the primary female hormone?",
                arQuestion: "ما هو الهرمون الرئيسي للأنوثة؟",
                options: ["Testosterone", "Adrenaline", "Estrogen", "Cortisol"],
                arOptions: ["التستوستيرون", "الأدرينالين", "الإستروجين", "الكورتيزول"],
                correctAnswer: "Estrogen"
            },
            {
                question: "What is 'Sterilization' in medicine?",
                arQuestion: "ما هو 'التعقيم' (Sterilization) في الطب؟",
                options: ["Cleaning the room", "Washing hands", "Killing all microbes and germs", "Wearing gloves"],
                arOptions: ["تنظيف الغرفة", "غسل اليدين", "قتل جميع الميكروبات والجراثيم", "ارتداء القفازات"],
                correctAnswer: "Killing all microbes and germs"
            },
            {
                question: "What is a 'CT Scan'?",
                arQuestion: "ما هي 'الأشعة المقطعية' (CT Scan)؟",
                options: ["Ultrasound imaging", "Detailed cross-sectional imaging using X-rays", "Magnetic Resonance Imaging (MRI)", "Electrocardiogram (ECG)"],
                arOptions: ["تصوير بالموجات فوق الصوتية", "تصوير مقطعي مفصل باستخدام الأشعة السينية", "تصوير بالرنين المغناطيسي", "تخطيط للقلب"],
                correctAnswer: "Detailed cross-sectional imaging using X-rays"
            },
            {
                question: "What is the function of white blood cells?",
                arQuestion: "ما هي وظيفة خلايا الدم البيضاء؟",
                options: ["Transporting oxygen", "Blood clotting", "Defending the body (immunity)", "Producing hormones"],
                arOptions: ["نقل الأكسجين", "تخثر الدم", "الدفاع عن الجسم (المناعة)", "إنتاج الهرمونات"],
                correctAnswer: "Defending the body (immunity)"
            },
            {
                question: "What is 'Morphine'?",
                arQuestion: "ما هو 'المورفين' (Morphine)؟",
                options: ["A strong opioid pain reliever", "An antibiotic", "An inhalational anesthetic drug", "A vitamin"],
                arOptions: ["مسكن ألم أفيوني قوي", "مضاد حيوي", "دواء تخدير استنشاقي", "فيتامين"],
                correctAnswer: "A strong opioid pain reliever"
            },
            {
                question: "What is a 'local anesthetic' like Lidocaine?",
                arQuestion: "ما هو 'مخدر موضعي' مثل الليدوكائين (Lidocaine)؟",
                options: ["Causes sleep", "Blocks pain sensation in a specific area", "Reduces fever", "Stops bleeding"],
                arOptions: ["يسبب النوم", "يمنع الإحساس بالألم في منطقة معينة", "يخفض الحرارة", "يوقف النزيف"],
                correctAnswer: "Blocks pain sensation in a specific area"
            },
            {
                question: "What is 'Hepatitis'?",
                arQuestion: "ما هو 'التهاب الكبد الوبائي' (Hepatitis)؟",
                options: ["Inflammation of the liver", "Inflammation of the heart", "Inflammation of the brain", "Inflammation of the joints"],
                arOptions: ["التهاب يصيب الكبد", "التهاب يصيب القلب", "التهاب يصيب الدماغ", "التهاب يصيب المفاصل"],
                correctAnswer: "Inflammation of the liver"
            },
            {
                question: "What is an 'MRI' (Magnetic Resonance Imaging)?",
                arQuestion: "ما هو 'الرنين المغناطيسي' (MRI)؟",
                options: ["Uses X-rays", "Uses a magnetic field to produce detailed images", "Uses sound waves", "Measures electrical activity"],
                arOptions: ["استخدام الأشعة السينية", "استخدام مجال مغناطيسي لإنتاج صور مفصلة", "استخدام الموجات الصوتية", "قياس النشاط الكهربائي"],
                correctAnswer: "Uses a magnetic field to produce detailed images"
            }
        ],
        hard: [
            {
                question: "What is 'MAC' (Minimum Alveolar Concentration) in anesthesia?",
                arQuestion: "ما هو 'MAC' (Minimum Alveolar Concentration) في التخدير؟",
                options: ["Maximum allowed dose", "The concentration of inhalational anesthetic that prevents movement in 50% of patients", "Oxygen level in the blood", "Blood pressure"],
                arOptions: ["أقصى جرعة مسموحة", "تركيز المخدر الاستنشاقي لمنع الحركة عند 50% من المرضى", "مستوى الأكسجين في الدم", "ضغط الدم"],
                correctAnswer: "The concentration of inhalational anesthetic that prevents movement in 50% of patients"
            },
            {
                question: "What drug is used to reverse non-depolarizing muscle relaxants?",
                arQuestion: "ما هو الدواء المستخدم لعكس تأثير مرخيات العضلات (Non-Depolarizing)؟",
                options: ["Propofol", "Neostigmine", "Adrenaline", "Atropine"],
                arOptions: ["البروبوفول", "النيوستيغمين (Neostigmine)", "الأدرينالين", "الأتروبين"],
                correctAnswer: "Neostigmine"
            },
            {
                question: "What is 'Succinylcholine'?",
                arQuestion: "ما هو 'السكولين' (Succinylcholine)؟",
                options: ["A pain reliever", "A depolarizing muscle relaxant (fast-acting)", "An inhalational anesthetic", "A drug to raise blood pressure"],
                arOptions: ["مسكن ألم", "مرخي عضلي مزيل للاستقطاب (سريع المفعول)", "مخدر استنشاقي", "دواء لرفع الضغط"],
                correctAnswer: "A depolarizing muscle relaxant (fast-acting)"
            },
            {
                question: "What is the 'Aldrete Score'?",
                arQuestion: "ما هو 'مقياس ألدريت' (Aldrete Score)؟",
                options: ["A score to assess surgical risk", "A score to assess patient readiness for discharge from recovery (PACU)", "A score for depth of anesthesia", "A pain scale"],
                arOptions: ["مقياس لتقييم خطر الجراحة", "مقياس لتقييم جاهزية المريض للخروج من الإفاقة", "مقياس لعمق التخدير", "مقياس للألم"],
                correctAnswer: "A score to assess patient readiness for discharge from recovery (PACU)"
            },
            {
                question: "What is 'Conscious Sedation'?",
                arQuestion: "ما هو 'التخدير الواعي' (Conscious Sedation)؟",
                options: ["Full general anesthesia", "Sedation that reduces consciousness but the patient remains responsive", "Spinal anesthesia", "Local anesthesia"],
                arOptions: ["التخدير العام الكامل", "تخدير يقلل الوعي ولكن المريض يبقى مستجيباً", "التخدير النصفي", "التخدير الموضعي"],
                correctAnswer: "Sedation that reduces consciousness but the patient remains responsive"
            },
            {
                question: "What is 'Atropine' and one of its uses in anesthesia?",
                arQuestion: "ما هو 'الأتروبين' (Atropine) وما هي إحدى استخداماته في التخدير؟",
                options: ["To increase blood pressure", "To increase heart rate (treat bradycardia)", "As a muscle relaxant", "As an intravenous anesthetic"],
                arOptions: ["لزيادة ضغط الدم", "لزيادة معدل ضربات القلب (علاج بطء القلب)", "كمرخي عضلي", "كمخدر وريدي"],
                correctAnswer: "To increase heart rate (treat bradycardia)"
            },
            {
                question: "Which artery is most often used for invasive arterial blood pressure monitoring?",
                arQuestion: "ما هو الشريان الذي يتم قياس ضغط الدم الشرياني الغازي (Invasive) من خلاله غالباً؟",
                options: ["Femoral artery", "Carotid artery", "Radial Artery", "Brachial artery"],
                arOptions: ["الشريان الفخذي", "الشريان السباتي", "الشريان الكعبري (Radial Artery)", "الشريان العضدي"],
                correctAnswer: "Radial Artery"
            },
            {
                question: "What is a 'BIS Monitor'?",
                arQuestion: "ما هو 'مقياس بيس' (BIS Monitor)؟",
                options: ["Measures sugar level", "Measures oxygen level", "Measures depth of anesthesia (brain activity)", "Measures temperature"],
                arOptions: ["يقيس مستوى السكر", "يقيس مستوى الأكسجين", "يقيس عمق التخدير (نشاط الدماغ)", "يقيس درجة الحرارة"],
                correctAnswer: "Measures depth of anesthesia (brain activity)"
            },
            {
                question: "What is 'Malignant Hyperthermia'?",
                arQuestion: "ما هو 'فرط الحرارة الخبيث' (Malignant Hyperthermia)؟",
                options: ["A slight fever", "A common allergic reaction", "A rare and dangerous genetic condition triggered by some anesthetic drugs", "Hypothermia"],
                arOptions: ["ارتفاع بسيط في الحرارة", "رد فعل تحسسي شائع", "حالة وراثية نادرة وخطيرة تحدث مع بعض أدوية التخدير", "انخفاض حرارة الجسم"],
                correctAnswer: "A rare and dangerous genetic condition triggered by some anesthetic drugs"
            },
            {
                question: "What drug is used to treat 'Malignant Hyperthermia'?",
                arQuestion: "ما هو الدواء المستخدم لعلاج 'فرط الحرارة الخبيث'؟",
                options: ["Insulin", "Dantrolene", "Aspirin", "Morphine"],
                arOptions: ["الأنسولين", "الدانترولين (Dantrolene)", "الأسبرين", "المورفين"],
                correctAnswer: "Dantrolene"
            },
            {
                question: "What is the 'ASA Physical Status Classification'?",
                arQuestion: "ما هو 'تصنيف ASA' (ASA Physical Status Classification)؟",
                options: ["Classifies the type of surgery", "Classifies the patient's physical condition before surgery", "Classifies the surgeon's skill", "Classifies the type of anesthesia"],
                arOptions: ["يصنف نوع الجراحة", "يصنف الحالة الجسدية للمريض قبل الجراحة", "يصنف مهارة الجراح", "يصنف نوع التخدير"],
                correctAnswer: "Classifies the patient's physical condition before surgery"
            },
            {
                question: "What is 'Sevoflurane'?",
                arQuestion: "ما هو 'السيفوفلوران' (Sevoflurane)؟", // Note: Original AR had typo 'Sevoflane'
                options: ["An inhalational anesthetic (gas)", "An antibiotic", "A muscle relaxant", "A pain reliever"],
                arOptions: ["مخدر استنشاقي (غاز)", "مضاد حيوي", "مرخي عضلي", "مسكن ألم"],
                correctAnswer: "An inhalational anesthetic (gas)"
            },
            {
                question: "What is 'ICP' (Intracranial Pressure)?",
                arQuestion: "ما هو 'الضغط داخل القحف' (ICP)؟", // Corrected typo from original AR 'الضغظ'
                options: ["Blood pressure", "Pressure inside the skull", "Pressure inside the eye", "Middle ear pressure"],
                arOptions: ["ضغط الدم", "الضغط داخل الجمجمة", "الضغط داخل العين", "ضغط الأذن الوسطى"],
                correctAnswer: "Pressure inside the skull"
            },
            {
                question: "What is the 'Glasgow Coma Scale' (GCS)?",
                arQuestion: "ما هو 'مقياس غلاسكو للغيبوبة' (Glasgow Coma Scale)؟",
                options: ["Measures sugar level", "Measures kidney function", "Measures a patient's level of consciousness", "Measures pain intensity"],
                arOptions: ["يقيس مستوى السكر", "يقيس وظائف الكلى", "يقيس مستوى الوعي للمريض", "يقيس شدة الألم"],
                correctAnswer: "Measures a patient's level of consciousness"
            },
            {
                question: "What is 'Cardiac Output'?",
                arQuestion: "ما هو 'النتاج القلبي' (Cardiac Output)؟",
                options: ["Heart rate per minute", "The amount of blood pumped by the heart per minute", "Systolic blood pressure", "Oxygen level in the heart"],
                arOptions: ["عدد ضربات القلب في الدقيقة", "كمية الدم التي يضخها القلب في الدقيقة", "ضغط الدم الانقباضي", "مستوى الأكسجين في القلب"],
                correctAnswer: "The amount of blood pumped by the heart per minute"
            },
            {
                question: "What medical gas is used to inflate the abdomen during laparoscopic surgery?",
                arQuestion: "ما هو الغاز الطبي الذي يستخدم لانتفاخ البطن أثناء جراحة المنظار؟",
                options: ["Oxygen", "Air", "Carbon Dioxide (CO2)", "Nitrogen"],
                arOptions: ["الأكسجين", "الهواء", "ثاني أكسيد الكربون (CO2)", "النيتروجين"],
                correctAnswer: "Carbon Dioxide (CO2)"
            },
            {
                question: "What is 'Fentanyl'?",
                arQuestion: "ما هو 'الفنتانيل' (Fentanyl)؟",
                options: ["An inhalational anesthetic", "A very strong opioid pain reliever", "An antiemetic (anti-vomiting)", "A drug to lower blood pressure"],
                arOptions: ["مخدر استنشاقي", "مسكن ألم أفيوني قوي جداً", "مضاد للقىء", "دواء لخفض الضغط"],
                correctAnswer: "A very strong opioid pain reliever"
            },
            {
                question: "What is an 'LMA' (Laryngeal Mask Airway)?",
                arQuestion: "ما هو 'LMA' (Laryngeal Mask Airway)؟",
                options: ["An endotracheal tube", "An airway device placed above the larynx", "A standard oxygen mask", "A feeding tube"],
                arOptions: ["أنبوب تنبيب رغامي", "جهاز لتأمين مجرى الهواء يوضع فوق الحنجرة", "قناع أكسجين عادي", "أنبوب للتغذية"],
                correctAnswer: "An airway device placed above the larynx"
            },
            {
                question: "What is the 'Mallampati Score'?",
                arQuestion: "ما هو 'مقياس مالمباتي' (Mallampati Score)؟",
                options: ["Assesses the difficulty of endotracheal intubation", "Assesses bleeding risk", "Assesses lung function", "Assesses depth of anesthesia"],
                arOptions: ["يقيم صعوبة التنبيب الرغامي", "يقيم خطر النزيف", "يقيم وظائف الرئة", "يقيم عمق التخدير"],
                correctAnswer: "Assesses the difficulty of endotracheal intubation"
            },
            {
                question: "What is 'Epinephrine' (Adrenaline)?",
                arQuestion: "ما هو 'الأدرينالين' (Epinephrine)؟",
                options: ["A drug that lowers blood pressure", "A drug used in resuscitation and to treat anaphylaxis", "A local anesthetic", "A muscle relaxant"],
                arOptions: ["دواء يخفض الضغط", "دواء يستخدم في الإنعاش ولعلاج الحساسية المفرطة", "مخدر موضعي", "مرخي عضلي"],
                correctAnswer: "A drug used in resuscitation and to treat anaphylaxis"
            },
            {
                question: "What is 'Aspiration Pneumonitis'?",
                arQuestion: "ما هي 'متلازمة شفط الرئة' (Aspiration Pneumonitis)؟", // Corrected AR translation
                options: ["Pneumonia caused by stomach contents entering the lungs", "A clot in the lung (Pulmonary Embolism)", "Fluid in the lung (Pulmonary Edema)", "Bacterial pneumonia"],
                arOptions: ["التهاب رئوي بسبب دخول محتويات المعدة للرئة", "جلطة في الرئة", "ماء على الرئة", "التهاب بكتيري"],
                correctAnswer: "Pneumonia caused by stomach contents entering the lungs"
            },
            {
                question: "What is 'Digoxin'?",
                arQuestion: "ما هو 'الديجوكسين' (Digoxin)؟",
                options: ["An antibiotic", "A drug to strengthen the heart muscle (used for heart failure)", "A drug to lower cholesterol", "A drug for diabetes"],
                arOptions: ["مضاد حيوي", "دواء لتقوية عضلة القلب (يستخدم لفشل القلب)", "دواء لخفض الكوليسترول", "دواء للسكري"],
                correctAnswer: "A drug to strengthen the heart muscle (used for heart failure)"
            },
            {
                question: "What is 'Warfarin'?",
                arQuestion: "ما هو 'الوارفارين' (Warfarin)؟",
                options: ["An anticoagulant (blood thinner)", "A drug to raise blood pressure", "An antiviral", "A vitamin"],
                arOptions: ["دواء مضاد للتخثر (مسيل للدم)", "دواء لرفع الضغط", "مضاد للفيروسات", "فيتامين"],
                correctAnswer: "An anticoagulant (blood thinner)"
            },
            {
                question: "What is 'Mannitol'?",
                arQuestion: "ما هو 'المانيتول' (Mannitol)؟",
                options: ["A simple sugar", "An osmotic diuretic (used to reduce intracranial pressure)", "An antibiotic", "A muscle relaxant"],
                arOptions: ["سكر بسيط", "مدر بولي (يستخدم لتقليل الضغط داخل القحف)", "مضاد حيوي", "مرخي عضلي"],
                correctAnswer: "An osmotic diuretic (used to reduce intracranial pressure)"
            },
            {
                question: "What is 'Ondansetron' (Zofran)?",
                arQuestion: "ما هو 'الأوندانسيترون' (Ondansetron) - (Zofran)؟",
                options: ["A pain reliever", "An anti-nausea and anti-vomiting drug", "An antibiotic", "An anesthetic"],
                arOptions: ["مسكن ألم", "مضاد للغثيان والقيء", "مضاد حيوي", "مخدر"],
                correctAnswer: "An anti-nausea and anti-vomiting drug"
            }
        ]
    }; // نهاية كائن questionBank بالكامل

    // قم بخلط الأسئلة
    shuffleArray(questionBank.easy);
    shuffleArray(questionBank.medium);
    shuffleArray(questionBank.hard);

    // متغيرات اللعبة
    let score = 0;
    let lives = 8;
    let canAnswer = true;
    let currentDifficulty = 'easy';
    let difficultyIndex = { easy: 0, medium: 0, hard: 0 };
    let performanceStats = {
        easy: { correct: 0, total: 0 },
        medium: { correct: 0, total: 0 },
        hard: { correct: 0, total: 0 }
    };
    let hasLeveledUp = { toMedium: false, toHard: false };
    let currentQuestionObject = null; // لحفظ السؤال الحالي للترجمة

    // جلب عناصر HTML
    const scoreElement = document.getElementById('score');
    const livesDisplay = document.getElementById('lives-display');
    const codeSnippetElement = document.getElementById('code-snippet');
    const optionsContainer = document.getElementById('options-container');
    const feedbackElement = document.getElementById('feedback');
    const quizContainer = document.getElementById('quiz');
    const gameWrapper = document.getElementById('game-wrapper');
    const lossOverlay = document.getElementById('loss-overlay');
    const restartBtnOverlay = document.getElementById('restart-btn-overlay');
    const difficultyLevelElement = document.getElementById('difficulty-level');
    const wrongAnswerOverlay = document.getElementById('wrong-answer-overlay');
    const correctAnswerSpan = document.getElementById('correct-answer-span');
    const finalScoreDisplay = document.getElementById('final-score-display');
    const translateBtn = document.getElementById('translate-btn'); // جلب زر الترجمة


    // دالة تحديث عرض المحاولات (القلوب)
    function updateLivesDisplay() {
        livesDisplay.innerHTML = '';
        for (let i = 0; i < lives; i++) {
            livesDisplay.appendChild(document.createElement('span')).textContent = '❤';
        }
        for (let i = lives; i < 8; i++) {
            const emptyHeart = document.createElement('span');
            emptyHeart.textContent = '♡';
            emptyHeart.style.color = '#4a2c5a';
            livesDisplay.appendChild(emptyHeart);
        }
    }

    // دالة تحميل السؤال
    function loadQuestion() {
        canAnswer = true;
        feedbackElement.textContent = '';
        feedbackElement.className = 'feedback';
        quizContainer.classList.remove('correct-answer-animation', 'wrong-answer-animation');

        // إعادة تعيين حالة الترجمة
        const preElement = codeSnippetElement.parentElement;
        if (preElement) {
            preElement.style.direction = 'ltr'; // العودة للإنجليزية
            preElement.style.textAlign = 'left';
        }
        translateBtn.disabled = false;
        currentQuestionObject = null; // مسح السؤال القديم

        if (lives <= 0) {
            showFinalResults("loss");
            return;
        }

        updateDifficultyDisplay();
        let index = difficultyIndex[currentDifficulty];

        if (index >= questionBank[currentDifficulty].length) {
            if (currentDifficulty === 'hard') {
                showFinalResults("win");
                return;
            } else if (currentDifficulty === 'medium') {
                currentDifficulty = 'hard';
            } else if (currentDifficulty === 'easy') {
                currentDifficulty = 'medium';
            }
            index = 0;
            difficultyIndex[currentDifficulty] = 0;
            updateDifficultyDisplay();
        }

        index = difficultyIndex[currentDifficulty];
        const currentQuestion = questionBank[currentDifficulty][index];
        currentQuestionObject = currentQuestion; // تخزين السؤال الحالي للترجمة

        // عرض السؤال الإنجليزي
        codeSnippetElement.innerText = currentQuestion.question;

        optionsContainer.innerHTML = '';
        currentQuestion.options.forEach(option => {
            const button = document.createElement('button');
            button.innerText = option; // عرض الخيار الإنجليزي
            button.addEventListener('click', () => selectAnswer(option));
            optionsContainer.appendChild(button);
        });
    }

    // دالة لتحديث عرض المستوى وألوانه
    function updateDifficultyDisplay() {
        difficultyLevelElement.classList.remove('easy', 'medium', 'hard');
        if (currentDifficulty === 'easy') {
            difficultyLevelElement.textContent = 'سهل';
        } else if (currentDifficulty === 'medium') {
            difficultyLevelElement.textContent = 'متوسط';
        } else {
            difficultyLevelElement.textContent = 'صعب';
        }
        difficultyLevelElement.classList.add(currentDifficulty);
    }

    // دالة عند اختيار إجابة
    function selectAnswer(selectedOption) {
        if (!canAnswer) return;
        canAnswer = false; // منع الإجابات المتعددة
        translateBtn.disabled = true; // تعطيل الترجمة أثناء الإجابة

        const index = difficultyIndex[currentDifficulty];
        const currentQuestion = questionBank[currentDifficulty][index];
        const stats = performanceStats[currentDifficulty];

        stats.total++;
        difficultyIndex[currentDifficulty]++;

        if (selectedOption === currentQuestion.correctAnswer) {
            // --- الإجابة الصحيحة ---
            score += 10;
            feedbackElement.textContent = 'إجابة صحيحة! +10 نقاط';
            feedbackElement.classList.add('correct');
            quizContainer.classList.add('correct-answer-animation');
            stats.correct++;

            quizContainer.addEventListener('animationend', handleAnimationEnd, { once: true });
            setTimeout(() => {
                if (canAnswer === false) { handleAnimationEnd(); }
            }, 600);

        } else {
            // --- الإجابة الخاطئة ---
            score -= 5;
            lives--;
            updateLivesDisplay();

            feedbackElement.textContent = `إجابة خاطئة...`;
            feedbackElement.classList.add('wrong');
            quizContainer.classList.add('wrong-answer-animation');

            stats.correct = 0; // تصفير عداد التوالي
            stats.total = 0;

            quizContainer.addEventListener('animationend', () => {
                quizContainer.classList.remove('wrong-answer-animation');
                showWrongAnswerOverlay(currentQuestion.correctAnswer);
            }, { once: true });
        }

        scoreElement.textContent = score;
        checkDifficultyChange();
    }

    // دالة انتهاء الحركة (للإجابات الصحيحة فقط)
    function handleAnimationEnd() {
        if (canAnswer === false) {
            quizContainer.classList.remove('correct-answer-animation');
            loadQuestion(); // تحميل السؤال التالي
        }
    }

    // الدالة الرئيسية لمنطق تغيير المستوى
    function checkDifficultyChange() {
        const easyStats = performanceStats.easy;
        const mediumStats = performanceStats.medium;
        let difficultyChanged = false;

        // من سهل -> متوسط (5 على التوالي)
        if (currentDifficulty === 'easy' && !hasLeveledUp.toMedium && easyStats.total === 5) {
            const accuracy = (easyStats.correct / easyStats.total) * 100;
            if (accuracy === 100) {
                currentDifficulty = 'medium';
                difficultyChanged = true;
                hasLeveledUp.toMedium = true;
            }
        }

        // من متوسط -> صعب (5 على التوالي)
        if (currentDifficulty === 'medium' && !hasLeveledUp.toHard && mediumStats.total === 5) {
            const accuracy = (mediumStats.correct / mediumStats.total) * 100;
            if (accuracy === 100) {
                currentDifficulty = 'hard';
                difficultyChanged = true;
                hasLeveledUp.toHard = true;
            }
        }

        if (difficultyChanged) {
            feedbackElement.textContent = `... تم تغيير المستوى إلى ${currentDifficulty === 'medium' ? 'متوسط' : 'صعب'} ...`;
        }
    }

    // دالة عرض النتيجة النهائية
    function showFinalResults(status) {
        if (status === "loss") {
            finalScoreDisplay.textContent = `النقاط: ${score}`;
            gameWrapper.classList.add('blurred');
            lossOverlay.style.display = 'flex';
            restartBtnOverlay.onclick = () => location.reload();
        } else { // (status === "win")
            let title = 'تهانينا! لقد أكملت كل المستويات!';
            let message = `لقد حصلت على ${score} نقطة.`;
            quizContainer.style.borderColor = '#4ade80';
            quizContainer.innerHTML = `
                <h2>${title}</h2>
                <p>${message}</p>
                <button onclick="location.reload()" class="next-btn">إعادة الاختبار</button>
            `;
            const restartButton = quizContainer.querySelector('button');
            restartButton.style.background = '#4a2c5a';
            restartButton.style.width = '100%';
            restartButton.style.padding = '15px';
            restartButton.style.border = 'none';
            restartButton.style.color = '#f0e6ff';
            restartButton.style.fontSize = '1rem'; // (تصحيح) كان مكتوباً 1Rrem
            restartButton.style.borderRadius = '8px';
            restartButton.style.cursor = 'pointer';
            restartButton.style.transition = 'background-color 0.3s ease';
            restartButton.onmouseover = () => restartButton.style.background = '#6a4c7a';
            restartButton.onmouseout = () => restartButton.style.background = '#4a2c5a';
        }
    }

    // دالة إظهار شاشة الخطأ
    function showWrongAnswerOverlay(correctAnswer) {
        correctAnswerSpan.textContent = correctAnswer; // الإجابة الصحيحة بالإنجليزية
        wrongAnswerOverlay.style.display = 'flex';
        gameWrapper.classList.add('blurred');
    }

    // دالة إخفاء الشاشة والمتابعة
    function hideWrongAnswerOverlayAndContinue() {
        wrongAnswerOverlay.style.display = 'none';
        gameWrapper.classList.remove('blurred');
        loadQuestion();
    }

    // دالة لزر الترجمة (تترجم الخيارات أيضاً)
    function onTranslateClick() {
        // التحقق من وجود الترجمة قبل المتابعة
        if (!currentQuestionObject || !currentQuestionObject.arQuestion || !currentQuestionObject.arOptions) {
            console.error("Translation not available for this question."); // رسالة للمطور
            return;
        }

        const preElement = codeSnippetElement.parentElement;
        const optionButtons = optionsContainer.querySelectorAll('button');

        // 1. إظهار السؤال العربي
        codeSnippetElement.innerText = currentQuestionObject.arQuestion;

        // 2. تغيير اتجاه النص إلى اليمين
        preElement.style.direction = 'rtl';
        preElement.style.textAlign = 'right';

        // 3. ترجمة نص الأزرار
        optionButtons.forEach((button, index) => {
            // التحقق من وجود الترجمة للخيار الحالي
            if (currentQuestionObject.arOptions[index] !== undefined) {
                button.innerText = currentQuestionObject.arOptions[index];
            } else {
                console.warn(`Arabic option missing for index ${index}`); // رسالة للمطور
            }
        });

        // 4. تعطيل الزر مؤقتاً
        translateBtn.disabled = true;

        // 5. مؤقت لإعادته
        setTimeout(() => {
            // تأكد من أن السؤال لم يتغير أثناء فترة الانتظار (تجنب الأخطاء)
            if (!currentQuestionObject || codeSnippetElement.innerText !== currentQuestionObject.arQuestion) return;

            // 6. إعادة السؤال الإنجليزي
            codeSnippetElement.innerText = currentQuestionObject.question;

            // 7. إعادة اتجاه النص إلى اليسار
            preElement.style.direction = 'ltr';
            preElement.style.textAlign = 'left';

            // 8. إعادة نص الأزرار إلى الإنجليزية
            optionButtons.forEach((button, index) => {
                // التحقق من وجود الخيار الإنجليزي الأصلي
                if (currentQuestionObject.options[index] !== undefined) {
                    button.innerText = currentQuestionObject.options[index];
                } else {
                    console.warn(`English option missing for index ${index}`); // رسالة للمطور
                }
            });

            // 9. تفعيل الزر
            translateBtn.disabled = false;
        }, 3000); // 3 ثواني
    }

    // ربط الأحداث
    wrongAnswerOverlay.addEventListener('click', hideWrongAnswerOverlayAndContinue);
    translateBtn.addEventListener('click', onTranslateClick); // ربط زر الترجمة

    // بدء اللعبة
    updateLivesDisplay();
    loadQuestion();
});