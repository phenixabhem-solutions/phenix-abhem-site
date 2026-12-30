// PHÉNIX ABHEM SOLUTIONS : langues, heures des marchés, formulaires
var EMAIL="abib_abdelmalek@yahoo.fr",WA="213556131092",
  // Clé publique : elle permet seulement de déposer une demande, pas de lire quoi que ce soit.
  DEPOT={url:"https://ssgedhxcsoxenbeuexzr.supabase.co/rest/v1/rpc/site_demande",cle:"sb_publishable_JOA7l5ZunaRnp9V2-V7gsw_4MAjXjsE"},T={fr:{z_fr:"France, Belgique, Suisse",z_dz:"Algérie",z_ca:"Canada (Montréal)",z_ici:"Il est {h} à Alger",z_ou:"bureaux ouverts",z_fe:"bureaux fermés",er:"À remplir : ",en:"Envoi en cours…",ok_d:"Demande envoyée. Nous vous répondons rapidement.",ok_c:"Candidature envoyée. Pour ajouter votre CV, envoyez-le par WhatsApp.",ko:"Nous n’avons pas la confirmation de l’envoi. Pour être sûr, utilisez WhatsApp ou ",km:"écrivez-nous par e-mail"}};
T.en={n_about:"Our company",n_sol:"BPO solutions",n_qua:"Quality & performance",n_rec:"Careers",n_con:"Contact",
h_s:"PHÉNIX ABHEM SOLUTIONS is a BPO centre based in Algiers, serving companies in France, Belgium, Switzerland, Canada and Algeria.",h_b1:"I’m a company",h_b2:"I’m a candidate",
a_t:"Our company",a_1:"PHÉNIX ABHEM SOLUTIONS specialises in BPO outsourcing and customer relations, based in El Qods, Algiers.",a_3:"Experience built us. The future brings us together.",
s_t:"Our BPO solutions",s_i:"Complete services, tailored to your goals.",
s1:"B2B and B2C telesales",d1:"Phone sales campaigns targeting businesses and consumers.",s2:"Cold calling",d2:"Calls to new contacts to open business opportunities.",s3:"Customer acquisition",d3:"Structured campaigns to grow your customer base.",s4:"Lead qualification and appointment setting",d4:"Sorting contacts and filling your sales team’s calendar.",s5:"Customer service and after-sales",d5:"Answering requests, following up cases and handling complaints.",s6:"Customer retention",d6:"Follow-ups, renewals and satisfaction surveys.",s7:"Debt collection",d7:"Amicable reminders for unpaid invoices and payment follow-up.",d8:"File processing, data entry and administrative support.",
t_t:"Our sectors",t_i:"We adapt teams and scripts to your industry.",t1:"Telecoms and energy",t2:"Insurance and banking",t3:"Real estate",t4:"E-commerce and retail",t5:"Healthcare and services",t6:"Training and education",
g1:"French language",g2:"Geographic proximity",gd2:"Working hours close to those of Europe.",g3:"Young talent",gd3:"Motivated advisors, quickly trained on your business.",g4:"Controlled costs",
q_n:"Specific commitments are set by contract with each client.",
r_t:"Join our team",r_i:"We are looking for advisors and team leaders. Training provided.",f_name:"Full name",f_phone:"Phone",f_mail:"Email",f_city:"City",f_job:"Position",f_exp:"Experience",f_lang:"Languages spoken",f_msg:"Your message",r_cv:"Your email app opens with the application written out. Attach your CV.",
o1:"Telesales advisor",o2:"Customer service advisor",o3:"Appointment setter",o4:"Supervisor / team leader",e1:"Beginner",e2:"1 to 3 years",e3:"More than 3 years",
c_t:"Contact and quote request",c_i:"Describe your needs and we will reply quickly.",c_addr:"Address",c_tel:"Phone",f_comp:"Company",f_country:"Country",f_serv:"Service needed",f_vol:"Estimated volume (agents or hours)",c_note:"Your email app opens with the request written out: just send it."};
T.ar={n_about:"عن الشركة",n_sol:"حلولنا",n_qua:"الجودة والأداء",n_rec:"التوظيف",
h_t:"أسندوا علاقة عملائكم إلينا وطوّروا نشاطكم.",h_b1:"أنا شركة",
a_t:"عن الشركة",a_3:"الخبرة بنتنا، والمستقبل يجمعنا.",
s_t:"حلولنا",s_i:"خدمات متكاملة تناسب أهدافكم.",
s1:"البيع عبر الهاتف (B2B وB2C)",d1:"حملات بيع هاتفية موجهة للشركات والأفراد.",d2:"الاتصال بجهات جديدة لفتح فرص تجارية.",s3:"اكتساب العملاء",d3:"حملات منظمة لتوسيع قاعدة عملائكم.",s4:"تأهيل العملاء المحتملين وحجز المواعيد",d4:"فرز الاتصالات وملء جدول مواعيد فريقكم التجاري.",s5:"خدمة العملاء وما بعد البيع",d5:"الرد على الطلبات ومتابعة الملفات ومعالجة الشكاوى.",d6:"متابعة وتجديد واستبيانات رضا.",s7:"التحصيل",d7:"تذكير ودي بالمستحقات ومتابعة الدفعات.",s8:"المهام الإدارية الخلفية",d8:"معالجة الملفات وإدخال البيانات والدعم الإداري.",
t_t:"قطاعاتنا",t_i:"نكيّف فرقنا والنصوص حسب قطاعكم.",t1:"الاتصالات والطاقة",t2:"التأمين والبنوك",t3:"العقارات",t4:"التجارة الإلكترونية والتوزيع",t5:"الصحة والخدمات",t6:"التكوين والتعليم",
g1:"اللغة الفرنسية",g2:"القرب الجغرافي",gd2:"ساعات عمل قريبة من ساعات أوروبا.",g3:"مواهب شابة",gd3:"مستشارون متحمسون يتكوّنون بسرعة على نشاطكم.",g4:"تكاليف مضبوطة",
q_n:"تُحدد الالتزامات الدقيقة بعقد مع كل عميل.",
r_t:"انضموا إلى فريقنا",r_i:"نبحث عن مستشارين ومسؤولي فرق. التكوين مضمون.",f_name:"الاسم واللقب",f_phone:"الهاتف",f_mail:"البريد الإلكتروني",f_city:"المدينة",f_job:"المنصب المطلوب",f_exp:"الخبرة",f_lang:"اللغات المتحدَّث بها",r_cv:"ستفتح رسالتك الإلكترونية والطلب جاهز. أرفقوا سيرتكم الذاتية.",
o1:"مستشار بيع عبر الهاتف",o2:"مستشار خدمة العملاء",o3:"مكلف بحجز المواعيد",o4:"مشرف / رئيس فريق",e1:"مبتدئ",e2:"من 1 إلى 3 سنوات",e3:"أكثر من 3 سنوات",
c_i:"صِفوا حاجتكم وسنرد عليكم بسرعة.",c_addr:"العنوان",c_tel:"الهاتف",f_comp:"الشركة",f_country:"البلد",f_serv:"الخدمة المطلوبة",f_vol:"الحجم المقدَّر (أعوان أو ساعات)",c_note:"ستفتح رسالتك الإلكترونية والطلب جاهز: يكفي إرساله."};
Object.assign(T.en,{n_menu:"Menu",n_sol:"Services",n_qua:"Method",n_about:"Company",
h_t:"Your call centre in Algiers, working your customers’ hours",h_s:"PHÉNIX ABHEM SOLUTIONS sells, prospects, answers and follows up by phone for companies in France, Belgium, Switzerland, Canada and Algeria.",h_b1:"Request a quote",h_b2:"Join the team",
z_t:"Your customers’ day, seen from Algiers",z_n:"The bars show office hours, 9 am to 6 pm in each country, in Algiers time. Your campaign hours are agreed with you.",z_fr:"France, Belgium, Switzerland",z_dz:"Algeria",z_ca:"Canada (Montreal)",z_ici:"It is {h} in Algiers",z_ou:"offices open",z_fe:"offices closed",
k_t:"Our references",k_2:"Campaigns carried out for Papernest, with Orange and Free offers.",k_p:"We work directly with Canal+ Business and Rogers.",g_v:"Sell",g_s:"Answer",g_g:"Manage",
b_wa:"Send via WhatsApp",b_ma:"Send",adr:"El Qods, Algiers, Algeria",
r_cv:"“Send” gives us your application directly. To attach your CV, choose WhatsApp: the message is already written, just add the CV and send it.",c_note:"“Send” gives us your request directly. WhatsApp opens with the message already written: just send it.",er:"Fill in: ",en:"Sending…",ok_d:"Request sent. We will reply quickly.",ok_c:"Application sent. To add your CV, send it on WhatsApp.",ko:"We could not confirm that your message was sent. To be sure, use WhatsApp or ",km:"send us an email",
ttl:"Call centre in Algiers | PHÉNIX ABHEM SOLUTIONS",
gd1:"French-speaking advisors to talk with your customers.",
gd4:"Good value for money compared with European markets.",
g_t:"Why outsource to Algeria?",
a_2:"We support our clients on long-term campaigns, with a target capacity of 50 to 100 agents.",
s8:"Back office",
q_t:"A campaign, step by step",
q_i:"A clear method, with the details agreed with you.",
q1:"Script and goals",
qd1:"The script is written with you, with clear indicators.",
q2:"Training",
qd2:"Advisors are trained on your products and your pitch.",
q3:"Calls, monitoring and coaching",
qd3:"Calls are monitored and advisors get regular feedback.",
q4:"Reports",
qd4:"You follow the campaign results through regular reports.",
x1:"Example: offering a subscription, a renewal or an add-on.",
x2:"Example: finding the decision-maker and checking their interest.",
x3:"Example: calling back people who asked for information.",
x4:"Example: a dated appointment, with the client’s need already noted.",
x5:"Example: a customer calls about a bill, a fault or an order.",
x6:"Example: calling a customer before their contract ends.",
x7:"Example: reminding a customer of an overdue payment and agreeing a date.",
x8:"Example: checking documents and updating a customer database.",
ft:"Telesales, appointments, customer service, debt collection and back office, from Algiers.",
ml:"Legal notice and privacy (in French)"});
Object.assign(T.ar,{n_menu:"القائمة",n_sol:"خدماتنا",n_qua:"منهجيتنا",n_about:"الشركة",
h_t:"مركز اتصالكم في الجزائر العاصمة، بتوقيت عملائكم",h_s:"فينيكس أبهيم سوليوشنز تبيع وتبحث عن عملاء جدد وتجيب وتتابع عبر الهاتف لصالح الشركات في فرنسا وبلجيكا وسويسرا وكندا والجزائر.",h_b1:"طلب عرض سعر",h_b2:"انضموا إلى الفريق",
z_t:"يوم عملائكم كما نراه من الجزائر العاصمة",z_n:"تبيّن الأشرطة ساعات العمل من 9 صباحًا إلى 6 مساءً في كل بلد، حسب توقيت الجزائر. تُحدَّد مواعيد حملتكم معكم.",z_fr:"فرنسا، بلجيكا، سويسرا",z_dz:"الجزائر",z_ca:"كندا (مونتريال)",z_ici:"الساعة الآن {h} في الجزائر العاصمة",z_ou:"المكاتب مفتوحة",z_fe:"المكاتب مغلقة",
k_t:"عملاؤنا وحملاتنا",k_2:"حملات أنجزناها لصالح Papernest، مع عروض Orange وFree.",k_p:"نعمل مباشرة مع Canal+ Business وRogers.",g_v:"البيع",g_s:"الرد",g_g:"التسيير",
b_wa:"إرسال عبر واتساب",b_ma:"إرسال",adr:"حي القدس، الجزائر العاصمة، الجزائر",
r_cv:"زر «إرسال» يوصل إلينا طلبكم مباشرة. لإرفاق السيرة الذاتية اختاروا واتساب: الرسالة مكتوبة مسبقًا، أضيفوا السيرة الذاتية ثم أرسلوها.",c_note:"زر «إرسال» يوصل إلينا طلبكم مباشرة. يفتح واتساب والرسالة مكتوبة مسبقًا: يكفي إرسالها.",er:"يرجى ملء: ",en:"جارٍ الإرسال…",ok_d:"تم إرسال طلبكم. سنرد عليكم قريبًا.",ok_c:"تم إرسال طلب التوظيف. لإضافة السيرة الذاتية أرسلوها عبر واتساب.",ko:"لم نتمكن من تأكيد الإرسال. للتأكد، استعملوا واتساب أو ",km:"راسلونا عبر البريد الإلكتروني",
ttl:"مركز اتصال في الجزائر العاصمة | PHÉNIX ABHEM SOLUTIONS",
n_con:"اتصلوا بنا",
a_1:"فينيكس أبهيم سوليوشنز شركة متخصصة في الاستعانة بمصادر خارجية (BPO) وعلاقات العملاء، مقرها في حي القدس بالجزائر العاصمة.",
a_2:"نرافق عملاءنا في حملات مستمرة، بقدرة مستهدفة من 50 إلى 100 عون.",
s2:"البحث الهاتفي عن عملاء جدد",
s6:"تعزيز ولاء العملاء",
g_t:"لماذا الاستعانة بمصادر خارجية في الجزائر؟",
gd1:"مستشارون يتقنون الفرنسية للتواصل مع عملائكم.",
gd4:"قيمة جيدة مقابل السعر مقارنة بالأسواق الأوروبية.",
c_t:"اتصلوا بنا واطلبوا عرض سعر",
f_msg:"رسالتكم",
q_t:"الحملة خطوة بخطوة",
q_i:"منهجية واضحة تُحدَّد تفاصيلها معكم.",
q1:"النص والأهداف",
qd1:"يُعدّ النص معكم، مع مؤشرات واضحة.",
q2:"التكوين",
qd2:"يُكوَّن المستشارون على منتجاتكم وخطابكم.",
q3:"المكالمات والاستماع والتوجيه",
qd3:"نستمع إلى المكالمات ويتلقى المستشارون ملاحظات منتظمة.",
q4:"التقارير",
qd4:"تتابعون نتائج الحملة من خلال تقارير منتظمة.",
x1:"مثال: عرض اشتراك أو تجديد أو خدمة إضافية.",
x2:"مثال: الوصول إلى صاحب القرار والتأكد من اهتمامه.",
x3:"مثال: معاودة الاتصال بمن طلبوا معلومات.",
x4:"مثال: موعد محدد التاريخ مع تدوين حاجة العميل.",
x5:"مثال: عميل يتصل بشأن فاتورة أو عطل أو طلبية.",
x6:"مثال: الاتصال بالعميل قبل نهاية عقده.",
x7:"مثال: التذكير بدفعة متأخرة والاتفاق على تاريخ.",
x8:"مثال: مراجعة الوثائق وتحديث قاعدة بيانات العملاء.",
ft:"البيع عبر الهاتف وحجز المواعيد وخدمة العملاء والتحصيل والمهام الإدارية، من الجزائر العاصمة.",
ml:"الإشعارات القانونية والخصوصية (بالفرنسية)"});

var $=function(i){return document.getElementById(i)},els=[].slice.call(document.querySelectorAll("[data-i]")),L="fr";
els.forEach(function(e){T.fr[e.dataset.i]=e.textContent});T.fr.ttl=document.title;
function t(k){return (T[L]&&T[L][k])||T.fr[k]||""}
function langue(l,garde){
  L=T[l]?l:"fr";els.forEach(function(e){e.textContent=t(e.dataset.i)});
  document.title=t("ttl");document.documentElement.lang=L;document.documentElement.dir=L==="ar"?"rtl":"ltr";$("langue").value=L;heures();
  if(garde)try{localStorage.setItem("lang",L)}catch(e){}
}
$("langue").onchange=function(){langue(this.value,1)};
$("menu").onclick=function(){this.setAttribute("aria-expanded",$("nav").classList.toggle("o"))};
$("nav").onclick=function(e){if(e.target.closest("a")){this.classList.remove("o");$("menu").setAttribute("aria-expanded","false")}};

// Heures de bureau de chaque marché, placées sur l'horloge d'Alger (6 h à minuit)
var M=[["z_fr","Europe/Paris",[0,6]],["z_dz","Africa/Algiers",[5,6]],["z_ca","America/Toronto",[0,6]]];
function local(z){var p={};new Intl.DateTimeFormat("en-GB",{timeZone:z,weekday:"short",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
  return {h:(+p.hour%24)+ +p.minute/60,s:String(+p.hour%24).padStart(2,"0")+":"+p.minute,j:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday)}}
function heures(){
  var a=local("Africa/Algiers"),pos=function(h){return (h-6)/18*100};
  $("ici").textContent=t("z_ici").replace("{h}",a.s);
  $("lignes").innerHTML=M.map(function(m){
    var o=local(m[1]),d=Math.round(a.h-o.h),ou;if(d>12)d-=24;if(d<-12)d+=24;
    ou=o.h>=9&&o.h<18&&m[2].indexOf(o.j)<0;
    return '<div class="li"><span><b>'+t(m[0])+'</b> <small class="'+(ou?"ou":"")+'"><bdi>'+o.s+'</bdi>, '+t(ou?"z_ou":"z_fe")+'</small></span><div class="pi '+(ou?"ou":"")+'"><i style="inset-inline-start:'+pos(9+d)+'%;width:50%"></i>'+(a.h>=6?'<u style="inset-inline-start:'+pos(a.h)+'%"></u>':"")+'</div></div>'}).join("")+
    '<div class="li gg"><span></span><div class="pi gr">'+[6,9,12,15,18,21,24].map(function(h){return "<bdi>"+h+" h</bdi>"}).join("")+"</div></div>";
}
setInterval(heures,30000);

// Formulaires : « Envoyer » dépose la demande dans notre outil de gestion. WhatsApp s'ouvre avec le texte prêt.
[].forEach.call(document.querySelectorAll("form"),function(f){
  f.onsubmit=function(ev){
    ev.preventDefault();
    var er=f.querySelector(".er"),bi=f.querySelector(".bi"),bo=f.querySelector("button[value=mail]"),wa=ev.submitter&&ev.submitter.value==="wa",nom=function(c){return c.closest("label").querySelector("span").textContent},ch=[].slice.call(f.querySelectorAll("label input,select,textarea")),
        ko=ch.filter(function(c){return !c.checkValidity()});
    if(bo.disabled&&!wa)return;bi.hidden=true;er.hidden=!ko.length;if(ko.length){er.textContent=t("er")+ko.map(nom).join(", ");ko[0].focus();return}
    var fr=function(c){return T.fr[c.closest("label").querySelector("span").dataset.i]},
        L1=ch.filter(function(c){return c.value.trim()}).map(function(c){return [fr(c),c.tagName==="SELECT"?T.fr[c.selectedOptions[0].dataset.i]:c.value.trim()]}),
        x=L1.map(function(l){return l[0]+" : "+l[1]}).join("\n"),
        s=f.dataset.sujet+" – "+f.elements.name.value.trim();
    if(wa){var a=document.createElement("a");a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(s+"\n\n"+x);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();return}
    var g=function(n){var c=f.elements[n];return c?(c.tagName==="SELECT"?T.fr[c.selectedOptions[0].dataset.i]:c.value.trim()):""},
        d={type:f.dataset.sujet,nom:g("name"),ent:g("comp"),tel:g("phone"),mail:g("mail"),lieu:g("country")||g("city"),objet:g("serv")||g("job"),volume:g("vol"),exp:g("exp"),langues:g("lang"),msg:g("msg"),langue:{fr:"Français",en:"Anglais",ar:"Arabe"}[L],piege:g("_honey")};
    var fini=function(){clearTimeout(stop);bo.disabled=false;bo.textContent=t("b_ma")},ac=new AbortController(),stop=setTimeout(function(){ac.abort()},20000);
    bo.disabled=true;bo.textContent=t("en");
    fetch(DEPOT.url,{method:"POST",headers:{"Content-Type":"application/json",apikey:DEPOT.cle},body:JSON.stringify({p:d}),signal:ac.signal})
      .then(function(r){return r.json()}).then(function(r){if(!r||r.recu!==true)throw Error(r&&r.message||"refus");fini();f.reset();bi.textContent=t(f.dataset.sujet==="Candidature"?"ok_c":"ok_d");bi.hidden=false})
      .catch(function(e){if(window.console)console.warn("Formulaire :",e.message);fini();er.textContent=t("ko");var m=document.createElement("a");m.href="mailto:"+EMAIL+"?subject="+encodeURIComponent(s)+"&body="+encodeURIComponent(x);m.textContent=t("km");er.appendChild(m);er.appendChild(document.createTextNode("."));er.hidden=false});
  };
});

var l0=new URLSearchParams(location.search).get("lang");if(!T[l0])try{l0=localStorage.getItem("lang")}catch(e){}
langue(l0||"fr");
