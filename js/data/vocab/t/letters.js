// Levelirás, vizsgafordulatok. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
Dear Sir or Madam|Tisztelt Hölgyem/Uram|DÍR SZÖR ÓR MEDÖM|B1|✉️|Dear Sir or Madam, I am writing to complain.
Dear Mr Smith|Kedves Smith úr|DÍR MISZTER SZMISZ|A2|✉️|Dear Mr Smith, thank you for your letter.
Yours faithfully|Tisztelettel (név nélküli megszólításnál)|JÓRZ FÉJSZFULI|B1|✍️|Yours faithfully, András Minta
Yours sincerely|Tisztelettel (névvel megszólítva)|JÓRZ SZINSZÍRLI|B1|✍️|Yours sincerely, Anna Kovács
Best wishes|Üdvözlettel|BESZT VISIZ|A2|💌|Best wishes, Peter
Love|Szeretettel|LAV|A2|❤️|Love, Kati
I am writing to...|Azért írok, hogy…|ÁJ EM RÁJTING TU|B1|✍️|I am writing to apply for the job.
I am writing with regard to...|…kapcsán írok|ÁJ EM RÁJTING VISZ RIGÁRD TU|B2|📌|I am writing with regard to your advertisement.
I would like to complain about...|Panaszt szeretnék tenni…|ÁJ VUD LÁJK TU KÖMPLÉJN ÖBAUT|B1|😠|I would like to complain about the service.
I would be grateful if...|Hálás lennék, ha…|ÁJ VUD BÍ GRÉJTFUL IF|B2|🙏|I would be grateful if you could send me a brochure.
Could you please let me know...|Kérem, tudassa velem…|KUD JÚ PLÍZ LET MÍ NÓU|B1|❓|Could you please let me know the price?
I look forward to hearing from you.|Várom válaszát.|ÁJ LUK FÓRVÖRD TU HÍRING FROM JÚ|B1|📬|I look forward to hearing from you.
Thank you for your letter.|Köszönöm a levelét.|SZENK JÚ FÓR JÓR LETER|A2|🙏|Thank you for your letter of 5 May.
Please find attached...|Csatolva küldöm…|PLÍZ FÁJND ÖTECST|B2|📎|Please find attached my CV.
I enclose...|Mellékelem…|ÁJ INKLÓUZ|B2|📎|I enclose a copy of the receipt.
I apologise for...|Elnézést kérek…|ÁJ EPOLÖDZSÁJZ FÓR|B1|🙏|I apologise for the delay.
I regret to inform you...|Sajnálattal közlöm…|ÁJ RIGRET TU INFÓRM JÚ|C1|😔|I regret to inform you that the course is full.
I would like to enquire about...|Érdeklődni szeretnék…|ÁJ VUD LÁJK TU INKVÁJER ÖBAUT|B2|❓|I would like to enquire about your courses.
I would like to apply for...|Szeretnék jelentkezni…|ÁJ VUD LÁJK TU EPLÁJ FÓR|B1|📝|I would like to apply for the position of receptionist.
I am interested in...|Érdekel…|ÁJ EM INTRESZTID IN|A2|🤔|I am interested in your offer.
As you can see from my CV...|Ahogy önéletrajzomból látható…|EZ JÚ KEN SZÍ FROM MÁJ SZÍ VÍ|B2|📄|As you can see from my CV, I have experience.
To make matters worse...|Ráadásul (még rosszabb)…|TU MÉJK METERZ VÖRSZ|B2|😣|To make matters worse, the room was dirty.
I expect a full refund.|Teljes visszatérítést várok.|ÁJ IKSZPEKT Ö FUL RÍFAND|B2|💶|I expect a full refund.
I would appreciate it if...|Megköszönném, ha…|ÁJ VUD ÖPRÍSIÉJT IT IF|B2|🙏|I would appreciate it if you replied soon.
Thank you in advance.|Előre is köszönöm.|SZENK JÚ IN EDVÁNSZ|B1|🙏|Thank you in advance for your help.
Do not hesitate to contact me.|Forduljon hozzám bizalommal.|DÚ NOT HEZITÉJT TU KONTEKT MÍ|B2|📞|If you have any questions, do not hesitate to contact me.
It was great to hear from you.|Nagyon örültem a leveled.|IT VOZ GRÉJT TU HÍR FROM JÚ|A2|😊|It was great to hear from you!
Sorry I haven't written for so long.|Bocs, hogy rég nem írtam.|SZORI ÁJ HEVNT RITN FÓR SZÓU LONG|B1|😅|Sorry I haven't written for so long.
Write back soon!|Írj hamar!|RÁJT BEK SZÚN|A2|✉️|Write back soon!
Give my love to...|Add át üdvözletem…|GIV MÁJ LAV TU|B1|💐|Give my love to your parents.
In my view...|Nézetem szerint…|IN MÁJ VJÚ|B2|💭|In my view, the plan is too expensive.
It is widely believed that...|Széles körben úgy tartják…|IT IZ VÁJDLI BILÍVD DZSET|C1|🌐|It is widely believed that money brings happiness.
There is no doubt that...|Kétségtelen, hogy…|DZSER IZ NÓU DAUT DZSET|B2|✅|There is no doubt that smoking is harmful.
All things considered...|Mindent egybevetve…|ÓL SZINGZ KÖNSZIDERD|C1|⚖️|All things considered, it was a success.
It could be argued that...|Érvelhetünk úgy, hogy…|IT KUD BÍ ÁRGJÚD DZSET|C1|🗣️|It could be argued that tests are unfair.
Hi Tom,|Szia Tom! (levél eleje)|HÁJ TOM|A1|👋|Hi Tom, how are you?
How are you?|Hogy vagy?|HAU ÁR JÚ|A1|🙂|How are you? I hope you're well.
See you soon!|Hamarosan találkozunk!|SZÍ JÚ SZÚN|A1|👋|See you soon! Love, Anna
Thanks for your email.|Köszi az e-mailed.|TENKSZ FOR JOR ÍMÉJL|A2|📧|Thanks for your email. It was great to hear from you.
I hope you are well.|Remélem, jól vagy.|ÁJ HÓP JÚ ÁR VEL|A2|🙏|I hope you and your family are well.
Guess what!|Képzeld!|GESZ VOT|A2|😮|Guess what! I've got a new job.
Let me know.|Szólj!|LET MÍ NÓ|A2|📩|Let me know if you can come.
I can't wait to see you.|Alig várom, hogy lássalak.|ÁJ KÁNT VÉJT TU SZÍ JÚ|A2|🤗|I can't wait to see you in summer.
Take care!|Vigyázz magadra!|TÉJK KER|A2|💛|Take care! Bye for now.
Bye for now.|Egyelőre ennyi.|BÁJ FOR NAU|A2|✋|That's all my news. Bye for now.
I'm sorry to hear that...|Sajnálattal hallom, hogy...|ÁJM SZORI TU HÍR DZET|B1|😔|I'm sorry to hear that you were ill.
Congratulations on...|Gratulálok ...-hoz|KONGREJCSULÉJSÖNZ ON|B1|🎉|Congratulations on your new job!
I'm writing to tell you...|Azért írok, hogy elmondjam...|ÁJM RÁJTING TU TEL JÚ|B1|✍️|I'm writing to tell you about my holiday.
Would you like to...?|Lenne kedved ...?|VUD JÚ LÁJK TU|A2|❓|Would you like to come with us?
By the way,...|Apropó, ...|BÁJ DZE VÉJ|B1|💡|By the way, have you seen Kate?
I am writing in response to...|...-ra válaszul írok|ÁJ EM RÁJTING IN RISZPONSZ TU|B2|📨|I am writing in response to your advertisement.
I would like to draw your attention to...|Szeretném felhívni a figyelmét ...-ra|ÁJ VUD LÁJK TU DRÓ JOR ETENSÖN TU|C1|📌|I would like to draw your attention to a problem.
I am afraid that...|Attól tartok, hogy...|ÁJ EM EFRÉJD DZET|B1|😬|I am afraid that I cannot attend.
I would be most grateful if you could...|Nagyon hálás lennék, ha...|ÁJ VUD BÍ MÓSZT GRÉJTFUL IF JÚ KUD|B2|🙏|I would be most grateful if you could reply soon.
Please do not hesitate to...|Kérem, ne habozzon ...|PLÍZ DÚ NOT HEZITÉJT TU|B2|📞|Please do not hesitate to call me.
I trust that...|Bízom benne, hogy...|ÁJ TRASZT DZET|C1|🤝|I trust that you will solve the problem.
I would like to point out that...|Szeretném kiemelni, hogy...|ÁJ VUD LÁJK TU POJNT AUT DZET|B2|👉|I would like to point out that the room was dirty.
Unfortunately,...|Sajnos, ...|ANFORCSUNETLI|A2|😕|Unfortunately, the hotel was full.
Firstly,...|Először is, ...|FÖRSZTLI|B1|1️⃣|Firstly, the food was cold.
Secondly,...|Másodszor, ...|SZEKENDLI|B1|2️⃣|Secondly, the staff were rude.
Lastly,...|Végül, ...|LÁSZTLI|B1|🔚|Lastly, I would like a refund.
Please accept my apologies.|Kérem, fogadja bocsánatkérésemet.|PLÍZ EKSZEPT MÁJ EPOLODZSIZ|B2|🙇|Please accept my apologies for the delay.
I am available for an interview...|Interjúra rendelkezésre állok...|ÁJ EM EVÉJLEBL FOR EN INTERVJÚ|B2|🗓️|I am available for an interview at any time.
I have experience in...|Tapasztalatom van ...-ban|ÁJ HEV IKSZPÍRIENSZ IN|B1|💼|I have experience in customer service.
I am confident that...|Biztos vagyok benne, hogy...|ÁJ EM KONFIDENT DZET|B2|😎|I am confident that I would be a good fit.
On balance,...|Mindent egybevetve, ...|ON BELENSZ|C1|⚖️|On balance, the advantages outweigh the disadvantages.
I firmly believe that...|Szilárdan hiszem, hogy...|ÁJ FÖRMLI BILÍV DZET|B2|💪|I firmly believe that school uniforms are useful.
I am writing in connection with ...|...kapcsán írok|ÁJ EM RÁJTING IN KÖNEKSÖN VIDZ|C1|✉️|I am writing in connection with your advertisement.
I trust this finds you well.|Remélem, jól van.|ÁJ TRASZT DZISZ FÁJNDZ JU VEL|C1|🙂|Dear Mr Smith, I trust this finds you well.
I remain, yours sincerely,|Maradok tisztelettel|ÁJ RIMÉJN JORZ SZINSZÍRLI|C1|✒️|I remain, yours sincerely, Anna Kovács
Dear ...,|Kedves ...!|DÍR|A1|✉️|Dear Kate,
Best wishes,|Üdvözlettel,|BESZT VISIZ|A1|💌|Best wishes, Anna
See you soon,|Hamarosan találkozunk,|SZÍ JU SZÚN|A1|👋|See you soon, Kate
Write soon!|Írj hamar!|RÁJT SZÚN|A1|✍️|Write soon!
I'm fine, thanks.|Jól vagyok, köszönöm.|ÁJM FÁJN THENKSZ|A1|🙂|I'm fine, thanks.
Hi!|Szia!|HÁJ|A1|👋|Hi! How are you?
Bye!|Szia!|BÁJ|A1|👋|Bye! Write soon.
`;
