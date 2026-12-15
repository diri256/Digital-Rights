const rules = 'https://pdpo.go.ug/media/2022/03/Data_Protection_and_Privacy_Regulations-2021.pdf';
const rights = 'https://odpc.go.ke/rights-of-a-data-subject/index.html';
const complaints = 'https://pdpo.go.ug/media/2022/02/Guidance_note_on_lodging_complaints.pdf';
const guides = {
  KE: [
    ['Your rights','Why do they need your ID?', 'You can ask how an organisation will use your personal information. You also have a right to access the data it holds about you.', 'Kenya’s Data Protection Act gives you a right to object to processing. When a service requests your ID, ask what information it needs and why.', rights],
    ['Practical tip','Ask before you post.', 'Sharing a photo from Nairobi? Check with the people in it before tagging them or using it to promote an event.', 'Explain who will see the image. When someone declines, choose another shot or crop them out. Legal rules depend on context and purpose.', 'https://www.odpc.go.ke/wp-content/uploads/2025/11/ODPC-%E2%80%93-GUIDANCE-NOTES-for-Processing-on-Publications-of-Recorded-Media.pdf'],
    ['Your rights','Fix a misleading record.', 'If a service lists false or misleading information about you, you can seek correction or deletion of that information.', 'Identify the record, explain the error and keep a copy of your request. This right concerns false or misleading information and has limits.', rights],
    ['Getting help','Report a privacy concern.', 'Kenya’s Office of the Data Protection Commissioner accepts complaints about how personal data is handled.', 'Keep relevant dates and correspondence. The ODPC form is for the person affected or someone acting on their behalf. Use the official channel for sensitive evidence.', 'https://www.odpc.go.ke/file-a-complaint/']
  ],
  UG: [
    ['Youth e-safety','Who can see your posts?', 'Even friends can copy a private post. Before accepting a request, check that you know and trust the person.', 'Review who can see your photos and personal details. The Internet Society Uganda Chapter’s E-Safety Education Toolkit covers online privacy on page 10.', 'assets/uganda/youth-e-safety.pdf#page=10'],
    ['Your rights','Check your records.', 'Uganda’s Data Protection and Privacy Regulations provide a process for requesting access to your personal information.', 'Start with the organisation that holds your data. Identify the records you need, ask about its access procedure and keep a copy of your request.', rules],
    ['Practical tip','Keep photos private.', 'Before posting a group picture, ask permission and check for visible school badges, IDs and addresses.', 'If an organisation uses your image in a way you did not expect, save the link, note the date and ask the organisation in writing how it is using the photo.', complaints],
    ['Getting help','Start a paper trail.', 'If a company mishandles your data, raise the issue in writing. Keep emails and a record of calls.', 'Uganda’s Personal Data Protection Office recommends noting the time of each call, the person you spoke to, what you discussed and their response.', complaints],
    ['Complaint process','When can you escalate?', 'If you receive no reply within 30 days or are unhappy with the response, you can contact Uganda’s Personal Data Protection Office.', 'The PDPO asks for written complaints on the appropriate form. Its guidance distinguishes insecure handling, inaccurate records and infringements of your rights.', complaints],
    ["Your rights","Why do they need your ID?","You can ask why a business wants your ID and how it will use it. Ask before sending a copy.","For example, ask a shop whether showing your ID is enough. Some services must verify your identity by law.","assets/uganda/privacy-act-2019.pdf"],
    ["Your rights","Stop unwanted adverts.","Write to the company and ask it to stop using your number for marketing. Keep the message.","If you do not know the sender, avoid links in the message. Find the company’s contact details independently.","https://pdpo.go.ug/media/2022/01/15122021123537-Guidance_note_on_lodging_complaints.pdf"],
    ["Your rights","Children have privacy too.","A child has a right to privacy. Before posting a school photo, think about what it reveals about the child.","The 2016 amendment lists privacy among children’s rights. Cover names, addresses and school badges before sharing photos.","assets/uganda/children-amendment-2016.pdf#page=8"],
    ["Practical tip","Leave private chats private.","Ask before sharing screenshots. Hide phone numbers and names. If someone threatens you, show the messages privately to someone who can help.","Sharing a warning with a trusted adult is different from posting it to a public group.","assets/uganda/youth-e-safety.pdf#page=10"],
    ["Practical tip","Stay out of other accounts.","A friend left their account open? Sign out or tell them. Don’t read their messages or post as them.","Knowing someone’s password does not mean you have permission to use it.","assets/uganda/youth-e-safety.pdf#page=8"],
    ["Practical tip","Protect your passwords.","Use a different password for each account. Turn on a second sign-in step where you can.","An extra check can help keep someone out even if they learn your password.","assets/uganda/youth-e-safety.pdf#page=10"],
    ["Practical tip","Keep your PIN secret.","Even if a caller says they work for your mobile money provider, never share your PIN or a one-time code.","End the call and contact your provider using a number you know is genuine.","https://www.ucc.co.ug/fraud-faqs/"],
    ["Practical tip","Did the money arrive?","Someone says they sent you money by mistake. Check your balance yourself before doing anything. Ask your provider for help.","A screenshot or text from a stranger is not proof of payment. Use the provider’s official reversal process.","https://www.ucc.co.ug/fraud-faqs/"],
    ["Practical tip","Watch for fake links.","A message promises a job or prize if you pay now? Don’t click the link. Contact the organisation directly.","Look up the organisation yourself. Scammers can copy a logo and make a message look genuine.","https://www.ucc.co.ug/fraud-faqs/"],
    ["Practical tip","Check before forwarding.","Before sharing breaking news, check who published it and when. Look for another trusted source.","An old photo can be real and still give the wrong impression about what happened today.","https://www.ucc.co.ug/misinformation-faqs/"],
    ["Practical tip","Can you trust that voice?","AI can copy someone’s voice. If a relative asks for money in a voice note, call their usual number first.","Use a contact you already have. Ask another family member to check if you cannot reach them.","https://www.ucc.co.ug/fraud-faqs/"],
    ["Your rights","You can speak up.","You can share your opinion about a public decision. Explain what you disagree with. Leave out threats and private addresses.","Article 29 protects freedom of expression. This freedom has legal limits. Separate facts you can check from your opinions.","https://cmis.parliament.go.ug/cmis/views/e138fbaf-95f5-4cbc-ac33-b4678be3577a%253B1.0"],
    ["Practical tip","Can you use that song?","Giving credit alone doesn’t give you permission. Use your own music or check that you can use the song in your video.","Look at the licence. A song cleared for a personal video may have different rules for an advert. Copyright exceptions can apply.","https://ursb.go.ug/wp-content/uploads/2025/10/Copyright-and-Neighbouring-Rights-Act-Cap.-222.pdf"],
    ["Getting help","Stop online bullying.","Don’t join in or share a hurtful post. Block and report the account. Check privately on the person being targeted.","Keep the username and date. If you are being bullied, ask someone you trust to help you report it.","assets/uganda/youth-e-safety.pdf#page=8"],
    ["Getting help","Is someone pressuring you?","If someone asks you for intimate photos, you can say no. If they threaten you, tell someone you trust. Children can call 116 for free.","Do not send more photos or money. Do not download or forward intimate images of a child. Report the account and keep its username.","https://sauti.mglsd.go.ug/sauti/contact"],
    ["Getting help","Worried about a child?","Call Uganda’s free child helpline on 116. You can ask for help for yourself or another child, day or night.","The 2024 amendment moves the National Children Authority’s functions to the ministry responsible for children. The ministry runs Sauti 116.","https://sauti.mglsd.go.ug/sauti/contact"]
  ]
};
// Local story copy is stored alongside each English card so the viewer works offline.
const cardLabels = {
  'Youth e-safety':['Obukuumi bw’abavubuka','Oburinzi bw’eminyeeto','Gwoko bulu'],
  'Practical tip':['Amagezi','Obuhabuzi','Tam me kony'],
  'Your rights':['Eddembe lyo','Obugabe bwawe','Twero ni'],
  'Getting help':['Okufuna obuyambi','Okutunga obuhwezi','Nongo kony'],
  'Complaint process':['Okwemulugunya','Okwetomboita','Miyo ripot']
};
const cardCopy = new WeakMap();
function addCopy(card,lg,nyn,ach) {
  cardCopy.set(card, Object.fromEntries([lg,nyn,ach].map(([title,tip],i)=>
    [['lg','nyn','ach'][i],[cardLabels[card[0]][i],title,tip]])));
}
addCopy(guides.UG[0],
  ["Ani alaba by’oteeka ku mutimbagano?","Ne mikwano gyo gisobola okukoppa by’owandiise. Kkiriza abo b’omanyi era be weesiga."],
  ["Nooha orikureeba ebi otaho?","N’abanywani baawe nibabaasa kukopa ebi ohandiikire. Ikiriza abo okumanya kandi abu orikwesiga."],
  ["Anga ma neno gin ma iketo?","Luremmi bene gitwero loko gin ma icoyo. Yee luwot ma ingeyo ki ma igeno keken."]);
addCopy(guides.UG[1],
  ["Kebera ebikukwatako","Osobola okusaba ekitongole okukulaga ebikukwatako bye kitereka."],
  ["Reeba amakuru gaawe","Noobaasa kushaba ekitongore kukworeka amakuru agarikukukwataho agu kibikire."],
  ["Nen lok ma mako in","Itwero penyo dul me tic me nyutti ngec ma gikano ma mako in."]);
addCopy(guides.UG[2],
  ["Kuuma ebifaananyi","Sooka osabe olukusa nga tonnassa kifaananyi kya banne ku mutimbagano. Kweka obubonero bw’essomero, endagamuntu n’endagiriro."],
  ["Rinda ebishushani","Banza oshabe orusa otakataireho ekishushani ky’abantu baingi. Shereka obumanyiso bw’eishomero, endagamuntu n’ahi barikutuura."],
  ["Gwok cal","Peny twero ma pud pe iketo cal pa lwak. Kan anyut pa gang kwan, kad me nyutu ngec ki kabedo ma gidak iye."]);
addCopy(guides.UG[3],
  ["Leka obujulizi","Kkampuni bw’ekozesa obubi ebikukwatako, giwandiikire. Kuuma obubaka era owandiike ddi lwe wakuba essimu."],
  ["Biike obuhame","Kampuni yaakozesa kubi amakuru gaawe, gihandiikire. Biika obutumwa kandi ohandiike obu wateerire esimu."],
  ["Kan caden","Ka kampuni otiyo ki ngec mamegi marac, coyi botgi. Kan kwena ki cawa ma ikok iye cim."]);
addCopy(guides.UG[4],
  ["Ddi lw’otuuka ku PDPO?","Bwe batakuddamu mu nnaku 30 oba ng’eky’okuddamu tekikumaze, tuukirira ofiisi ya PDPO."],
  ["Noohika ryari aha PDPO?","Baaba batakugarukiremu omu biro 30 nari otasiimire eky’okugarukamu, hikirira ofiisi ya PDPO."],
  ["Ipenyo PDPO awene?","Ka pe gidwoko i nino 30 onyo ka pe imito lagam ma gimiyo, kubbe ki ofici pa PDPO."]);
addCopy(guides.UG[5],
  ["Lwaki baagala endagamuntu yo?","Nga tonnaweereza kkobbi, buuza kkampuni lwaki eyagala endagamuntu yo era enagikozesa etya."],
  ["Ahabw’enki nibenda endagamuntu yaawe?","Otakatumire kopi, buuza kampuni ahabw’enki neeyenda endagamuntu yaawe n’oku eraagikorese."],
  ["Pingo gimito kad mamegi?","Ma pud pe icwalo kopi, peny kampuni pi ngo ma gimito kad mamegi ki kit ma gibitiyo kwede."]);
addCopy(guides.UG[6],
  ["Ggyako obulango bw’otayagala","Wandiikira kkampuni ogisabe ereke okukozesa ennamba yo okukuweereza obulango. Kuuma obubaka bwo."],
  ["Yemereza oburango obu otarikwenda","Handiikira kampuni ogishabe kurekera aho kukoresa namba yaawe kukutumira oburango. Biika obutumwa."],
  ["Juk kwena me cato jami","Coyi bot kampuni, ikwa gi gujuk tic ki namba ni me cwalo kwena me cato jami. Kan kwena ni."]);
addCopy(guides.UG[7],
  ["Abaana nabo balina eddembe","Omwana alina eddembe ly’ekyama. Nga tonnassa kifaananyi kya ssomero ku mutimbagano, lowooza ku bye kiraga ku mwana."],
  ["Abaana nabo baine obugabe","Omwana aine obugabe bw’okurinda enaama ze. Otakataireho ekishushani ky’eishomero, teekateeka aha bi kirikworeka aha mwana."],
  ["Lutino bene gitwero kano mung","Latin tye ki twero me gwoko mung. Ma pud pe iketo cal pa gang kwan, tam kong i kom ngec ma cal meno nyuto i kom latin."]);
addCopy(guides.UG[8],
  ["Kuuma emboozi yammwe","Saba olukusa nga tonnagabana bubaka. Kweka amannya n’ennamba. Bwe bakutiisatiisa, laga gw’oyesiga obubaka mu kyama."],
  ["Rinda enaama zanyu","Shaba orusa otakoorekire abandi obutumwa. Shereka amaziina na namba. Baakutiinisa, yoreka ou orikwesiga obutumwa omu kihama."],
  ["Gwok mung wu","Peny twero ma pud pe inyuto kwena ki dano mukene. Kan nying ki namba. Ka gigwoki ki lok me bwogo, nyut kwena bot dano ma igeno i mung."]);
addCopy(guides.UG[9],
  ["Tosoma bubaka bwa munno","Munno bw’aleka akawunti ye nga nzigule, mutegeeze oba gifulumemu. Towandiika ng’oli ye."],
  ["Reka akaunti y’ondi","Munywani waawe yaasigaho akaunti ye eigwire, mugambire nari gisohoremu. Otashoma butumwa bwe nari okahandiika nk’ori we."],
  ["Pe idony i akaunti pa ngat mukene","Ka laremi oweko akaunti ne oyabe, tit bot en onyo i aa ki iye. Pe ikwan kwena ne onyo icoyo i nyinge."]);
addCopy(guides.UG[10],
  ["Kuuma ebigambo byo ebyama","Kozesa ekigambo ekyama eky’enjawulo ku buli akawunti. Bw’oba osobola, teekawo emitendera ebiri egy’okuyingira."],
  ["Rinda ebigambo by’enaama","Koresa ekigambo ky’enaama ekitari kimwe aha buri akaunti. Ku oraabe noobaasa, koresa emitendera ebiri kutaahamu."],
  ["Gwok lok me mung","Tii ki lok me mung mapat pi akaunti acel acel. Ka itwero, ket yoo aryo me moko ni obedo in ka idonyo."]);
addCopy(guides.UG[11],
  ["PIN yo ya kyama","Towa muntu PIN yo oba kodi gy’ofunye ku ssimu, ne bw’agamba nti akolera kkampuni y’ensimbi ku ssimu."],
  ["PIN yaawe n’enaama","Otaha muntu PIN yaawe nari kodi y’omurundi gumwe, n’obu yaakugira ngu naakora omu kampuni y’esente z’aha simu."],
  ["PIN ni obedo mung","Pe imi ngat mo PIN ni onyo kodi me tic tyen acel, kadi ka owaco ni en tiyo pi kampuni me cente i cim."]);
addCopy(guides.UG[12],
  ["Ssente zaatuuse?","Omuntu agamba nti akuweerezza ssente mu nsobi? Sooka okebere ssente zo ku ssimu. Saba kkampuni yo obuyambi."],
  ["Esente zaahikire?","Omuntu naagira ngu yaakutumira esente omu nshobe? Banza okeebere esente zaawe. Shaba kampuni yaawe obuhwezi."],
  ["Cente dong oo?","Ngat mo waco ni ocwali cente ki bal? Kong inen cente ma tye i cim ni. Kwa kony ki bot kampuni ni."]);
addCopy(guides.UG[13],
  ["Weewale obubaka obw’obulimba","Bakusuubiza omulimu oba ekirabo bw’osasula kati? Tonyiga ku nnyunzi. Tuukirira ekitongole kennyini."],
  ["Yerinde obutumwa bw’ebishuba","Nibakuraganisa omurimo nari ekiconco waaheza kushashura hati? Otanyiga link. Hikirira ekitongore kyonyini."],
  ["Gwokke ki kwena me goba","Giciki tic onyo mot ka iculu cente kombedi? Pe idi link meno. Kubbe ki dul meno kikomi."]);
addCopy(guides.UG[14],
  ["Sooka okakase","Nga tonnaweereza mawulire, kebera ani eyagafulumya era ddi. Noonya ensibuko endala gye weesiga."],
  ["Banza ohamye","Otakatumiire abandi amakuru, reeba owaagashohoize n’obu gaashohoire. Sherura ahandi ahu orikwesiga."],
  ["Kong imok lok","Ma pud pe icwalo lok manyen, nen anga ma ocoyo ki awene. Yeny kama mukene ma igeno me moko lok meno."]);
addCopy(guides.UG[15],
  ["Eddoboozi eryo lya ani?","AI esobola okukoppa eddoboozi. Ow’ewaammwe bw’akusaba ssente mu bubaka bw’eddoboozi, sooka omukubire ku nnamba ye gy’omanyi."],
  ["Eiraka eryo n’ery’oha?","AI neebaasa kukopa eiraka. Omuntu w’omu ka yaakushaba esente omu butumwa bw’eiraka, banza omuteerere aha namba ye ei okumanya."],
  ["Dwon meno pa anga?","AI twero poro dwon pa dano. Ka dano me gang okwayi cente ki kwena me dwon, kong ikok namba ne ma ingeyo."]);
addCopy(guides.UG[16],
  ["Yogera endowooza yo","Osobola okwogera ku by’abakulembeze bye basalawo. Nnyonnyola ky’otakkiriza. Totiisatiisa bantu era tofulumya ndagiriro zaabwe."],
  ["Gamba eki orikuteekateeka","Noobaasa kugamba aha bi abeebembezi bacwamu. Shoboorora eki otarikwikiriza. Otatiinisa bantu nari okaranga ahu barikutuura."],
  ["Wac tammi","Itwero waco tammi i kom tam ma lutela gumoko. Tit gin ma pe iyee kwede. Pe ibwog dano onyo inyut kama gidak iye."]);
addCopy(guides.UG[17],
  ["Oluyimba luno olukozese?","Okwogera erinnya ly’omuyimbi kyokka si lukusa. Kozesa ennyimba zo oba kakasa nti okkirizibwa okukozesa oluyimba mu vidiyo."],
  ["Noobaasa kukoresa ekyeshongoro eki?","Okugamba eiziina ry’omweshongozi kyonka ti rusa. Koresa ebyeshongoro byawe nari ohamye ngu oine orusa rw’okubikoresa omu vidiyo."],
  ["Itwero tic ki wer man?","Waco nying lawero keken pe mini twero. Tii ki wer mamegi onyo imok ni itye ki twero me tic ki wer meno i video."]);
addCopy(guides.UG[18],
  ["Totiisatiisa balala ku mutimbagano","Tosaasaanya bubaka bulumya balala. Ziyiza akawunti eyo era giroope. Buuza gwe balumya mu kyama bw’ali."],
  ["Otahiganisa abandi","Otajanjaaza butumwa oburikusaasa abandi. Zibira akaunti egyo kandi ogiroope. Buuza ou barikuhiganisa omu kihama oku ari."],
  ["Pe inywal can pa dano","Pe icwal lok ma wano cwiny dano. Geng akaunti meno ki imii ripot. Peny ngat ma gideno i mung ka en tye maber."]);
addCopy(guides.UG[19],
  ["Waliwo akuwaliriza?","Osobola okugaana okuweereza ebifaananyi byo eby’ekyama. Bwe bakutiisatiisa, tegeeza gw’oyesiga. Abaana bayinza okukuba 116 ku bwereere."],
  ["Hariho orikukugyema?","Noobaasa kwanga kutuma ebishushani byawe eby’enaama. Baakutiinisa, gambira ou orikwesiga. Abaana nibabaasa kuteera 116 busha."],
  ["Ngat mo tye ka diyi?","Itwero kwero cwalo cal me mung mamegi. Ka gibwogi, tit bot ngat ma igeno. Lutino gitwero koko 116 labongo cul."]);
addCopy(guides.UG[20],
  ["Weeraliikiridde omwana?","Kuba ku 116 ku bwereere mu Uganda emisana oba ekiro. Osobola okwesabira obuyambi oba okubusabira omwana omulala."],
  ["Nooyeralikirira omwana?","Teera 116 busha omu Uganda nyomushana nari nyekiro. Noobaasa kweshabira obuhwezi nari kubushabira omwana ondi."],
  ["Iparo pi latin?","Kok 116 labongo cul i Uganda, dyeceng onyo dyewor. Itwero kwaco kony piri keni onyo pi latin mukene."]);
addCopy(guides.KE[0],
  ["Lwaki baagala endagamuntu yo?","Osobola okubuuza engeri gye banaakozesaamu ebikukwatako n’okusaba okulaba bye bakuterekako."],
  ["Ahabw’enki nibenda endagamuntu yaawe?","Noobaasa kubuuza oku baraakorese amakuru gaawe kandi oshabe kureeba agu babikire."],
  ["Pingo gimito kad mamegi?","Itwero penyo kit ma gibitiyo ki ngec mamegi ki kwaco me neno ngec ma gikano."]);
addCopy(guides.KE[1],
  ["Sooka osabe olukusa","Ossa ekifaananyi kya Nairobi ku mutimbagano? Buuza abakirimu nga tonnabateekako mannya oba okukikozesa okulanga omukolo."],
  ["Banza oshabe orusa","Nooteekaho ekishushani kya Nairobi? Buuza abakirimu otakataireho amaziina gaabo nari kukikoresa kuranga omukoro."],
  ["Kong ipeny twero","Itye ka keto cal me Nairobi? Peny jo ma i cal ma pud pe iketo nyinggi onyo itiyo ki cal me lando yub."]);
addCopy(guides.KE[2],
  ["Tereeza ebikyamu","Ebikukwatako bwe biba ebikyamu oba ebiwubya, osobola okusaba babitereeze oba babisangule."],
  ["Tereeza enshobe","Amakuru gaawe gaaba garimu enshobe nari nigahabisa, noobaasa kushaba bagatereeze nari bagaihemu."],
  ["Yub lok ma pe atir","Ka ngec ma mako in pe atir onyo bwolo dano, itwero kwaco ni guyub onyo gukwany woko."]);
addCopy(guides.KE[3],
  ["Loopa enkozesa embi ey’ebikukwatako","Mu Kenya osobola okutuusa okwemulugunya kwo ku ngeri gye bakozesaamu ebikukwatako eri ofiisi ya ODPC."],
  ["Roopa enkoresa mbi y’amakuru","Omu Kenya, ofiisi ya ODPC neeyakiira okwetomboita aha ku amakuru gaawe garikukoresibwa."],
  ["Mi ripot pi tic marac ki ngec","I Kenya, ofici pa ODPC gamo koko pa dano i kom kit ma gitiyo ki ngec ma mako gi."]);
