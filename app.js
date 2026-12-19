let currentLang = "en";
let selectedGenre = "All";
let activeStoryId = null;
let isSideBySide = false;

const uiText = {
  en: {
    siteTitle: "PageBridge",
    siteTagline: "Public Domain Bilingual Stories",
    langBtn: "简体中文",
    searchPlaceholder: "Search by title, author, or story text...",
    backBtn: "← Back to Stories",
    compareBtn: "Side-by-Side View",
    singleBtn: "Single Language View",
    goTop: "↑ Go to Top",
    noResults: "No stories matched your search.",
    enLabel: "English",
    zhLabel: "简体中文",
    countLabel: (n) => `Showing ${n} stories`,
    genres: {
      All: "All Genres",
      Mystery: "Mystery",
      Fantasy: "Fantasy",
      Fables: "Fables",
      Adventure: "Adventure",
      Folktales: "Folktales"
    }
  },
  zh: {
    siteTitle: "书桥 PageBridge",
    siteTagline: "公版双语短篇故事库",
    langBtn: "English",
    searchPlaceholder: "按标题、作者或故事正文搜索...",
    backBtn: "← 返回故事列表",
    compareBtn: "双语对照阅读",
    singleBtn: "单语阅读模式",
    goTop: "↑ 返回顶部",
    noResults: "未找到匹配的故事。",
    enLabel: "English 英文",
    zhLabel: "简体中文",
    countLabel: (n) => `共显示 ${n} 篇故事`,
    genres: {
      All: "全部类型",
      Mystery: "悬疑推理",
      Fantasy: "奇幻故事",
      Fables: "寓言故事",
      Adventure: "冒险探索",
      Folktales: "民间传说"
    }
  }
};

const baseStories = [
  {
    id: 1,
    genre: "Fables",
    en: {
      title: "The Tortoise and the Hare",
      author: "Aesop",
      paragraphs: [
        "A Hare was making fun of the Tortoise one day for being so slow. 'Do you ever get anywhere?' he asked with a mocking laugh.",
        "'Yes,' replied the Tortoise, 'and I get there sooner than you think. I'll run you a race and prove it.'",
        "The Hare was much amused at the idea of running a race with the Tortoise, but for the fun of the thing he agreed. So the Fox, who had consented to act as judge, marked the distance and started the runners off.",
        "The Hare was soon far out of sight, and to make the Tortoise feel very deeply how ridiculous it was for him to try a race with a Hare, he lay down beside the course to take a nap until the Tortoise should catch up.",
        "The Tortoise meanwhile kept going slowly but steadily, and, after a time, passed the place where the Hare was sleeping. When at last the Hare woke up, the Tortoise was near the goal. The Hare now ran his swiftest, but he could not overtake the Tortoise in time."
      ]
    },
    zh: {
      title: "龟兔赛跑",
      author: "伊索",
      paragraphs: [
        "有一天，兔子嘲笑乌龟爬得太慢。“你到底能不能走到目的地呀？”兔子轻蔑地大笑着问道。",
        "“能啊，”乌龟回答说，“而且我到达的速度比你想象的还要快。不信咱们赛跑一次，证明给你看。”",
        "兔子觉得和乌龟赛跑简直太可笑了，但为了图个乐子还是答应了下来。于是，同意担任裁判的狐狸画好了路线，宣布比赛开始。",
        "兔子很快便跑得无影无踪。为了让乌龟深刻体会到与兔子赛跑是多么荒唐，兔子干脆躺在赛道旁打起了盹，打算等乌龟追上来再跑。",
        "与此同时，乌龟虽然爬得慢，却始终一步一个脚印地坚持向前，不久便超过了正在熟睡的兔子。等兔子终于醒来时，乌龟已经快到终点了。兔子拼尽全力飞奔，却再也来不及追上乌龟了。"
      ]
    }
  },
  {
    id: 2,
    genre: "Mystery",
    en: {
      title: "The Tell-Tale Heart",
      author: "Edgar Allan Poe",
      paragraphs: [
        "True! Nervous—very, very dreadfully nervous I had been and am; but why will you say that I am mad? The disease had sharpened my senses—not destroyed—not dulled them.",
        "Above all was the sense of hearing acute. I heard all things in the heaven and in the earth. I heard many things in hell. How, then, am I mad? Hearken! and observe how healthily—how calmly I can tell you the whole story.",
        "It is impossible to say how first the idea entered my brain; but once conceived, it haunted me day and night. Object there was none. Passion there was none. I loved the old man. He had never wronged me. He had never given me insult. For his gold I had no desire. I think it was his eye! Yes, it was this! He had the eye of a vulture—a pale blue eye, with a film over it."
      ]
    },
    zh: {
      title: "泄密的心",
      author: "埃德加·爱伦·坡",
      paragraphs: [
        "没错！我一直神经质——非常、非常可怕地神经质，现在也依然如此；可你们凭什么说我疯了？这场病让我的感官变得敏锐，而不是摧毁或迟钝了它们。",
        "尤其是我的听觉变得异常灵敏。天上地下的一切声音我都听得见，甚至连地狱里的许多动静我也听得一清二楚。既然如此，我怎么会是疯子呢？听着！看看我能多么理智、多么平静地把整件事讲给你们听。",
        "很难说这个念头最初是如何钻进我脑海里的；可一旦产生，它便日夜缠绕着我。我并没有什么目的，也没有什么仇恨。我喜欢那位老人。他从未亏待过我，也从未侮辱过我。我对他的钱财毫无贪念。我想，是因为他的眼睛！对，就是它！他长着一只秃鹫般的眼睛——一只淡蓝色的眼睛，上面蒙着一层翳。"
      ]
    }
  },
  {
    id: 3,
    genre: "Fantasy",
    en: {
      title: "The Selfish Giant",
      author: "Oscar Wilde",
      paragraphs: [
        "Every afternoon, as they were coming from school, the children used to go and play in the Giant's garden. It was a large lovely garden, with soft green grass. Here and there over the grass stood beautiful flowers like stars, and there were twelve peach-trees that in the spring-time broke out into delicate blossoms of pink and pearl, and in the autumn bore rich fruit.",
        "One day the Giant came back. He had been to visit his friend the Cornish ogre, and had stayed with him for seven years. When he arrived he saw the children playing in the garden.",
        "'What are you doing here?' he cried in a very gruff voice, and the children ran away. 'My own garden is my own garden,' said the Giant; 'any one can understand that, and I will allow nobody to play in it but myself.' So he built a high wall all round it, and put up a notice-board: TRESPASSERS WILL BE PROSECUTED."
      ]
    },
    zh: {
      title: "自私的巨人",
      author: "奥斯卡·王尔德",
      paragraphs: [
        "每天下午放学后，孩子们总喜欢跑到巨人的花园里去玩耍。那是一座又大又美丽的花园，长满了柔软的绿草。草地上随处可见星星般美丽的花朵，还有十二棵桃树，一到春天便绽放出粉红与珍珠般娇嫩的花朵，到了秋天则结出累累硕果。",
        "有一天，巨人回来了。他之前去拜访他的朋友康沃尔食人魔，一住就是七年。回到家时，他看见孩子们正在花园里嬉戏。",
        "“你们在这里干什么？”他用十分粗哑的声音大吼一声，孩子们吓得四散奔逃。“我自己的花园就是我自己的花园，”巨人说，“谁都明白这个道理，除了我自己，我不准任何人在里面玩。”于是他在花园四周砌起了一道高墙，并竖起一块告示牌：擅入者法办。"
      ]
    }
  },
  {
    id: 4,
    genre: "Adventure",
    en: {
      title: "The Call of the Wild",
      author: "Jack London",
      paragraphs: [
        "Buck did not read the newspapers, or he would have known that trouble was brewing, not alone for himself, but for every tide-water dog, strong of muscle and with warm, long hair, from Puget Sound to San Diego.",
        "Because men, groping in the Arctic darkness, had found a yellow metal, and because steamship and transportation companies were booming the find, thousands of men were rushing into the Northland. These men wanted dogs, and the dogs they wanted were heavy dogs, with strong muscles by which to toil, and furry coats to protect them from the frost.",
        "Buck lived at a big house in the sun-kissed Santa Clara Valley. Judge Miller's place, it was called. Over this great demesne Buck ruled. Here he was born, and here he had lived the four years of his life."
      ]
    },
    zh: {
      title: "野性的呼唤",
      author: "杰克·伦敦",
      paragraphs: [
        "巴克不看报纸，否则它早就会知道，一场麻烦正在酝酿——不仅针对它自己，也针对从普吉特海湾到圣地亚哥沿海一带每一只肌肉发达、毛长暖和的狗。",
        "因为有人在北极的黑暗中摸索时发现了黄澄澄的金子，又因为轮船和运输公司大肆宣扬这一发现，成千上万的人正涌向北方荒原。这些人需要狗，而且他们要的是体格健壮、肌肉有力能干重活、毛皮厚实能抵御严寒的狗。",
        "巴克住在阳光明媚的圣克拉拉谷的一座大宅子里。那里被称为米勒法官庄园。巴克统治着这片广阔的领地。它在这里出生，也在这里度过了生命中的头四个年头。"
      ]
    }
  },
  {
    id: 5,
    genre: "Folktales",
    en: {
      title: "The Cowherd and the Weaver Girl",
      author: "Traditional Chinese Folktale",
      paragraphs: [
        "Long ago, a kind-hearted young cowherd lived with an old ox that possessed magical wisdom. With the ox's help, the cowherd met and married Zhinü, the youngest fairy weaver of the heavens.",
        "For several years they lived happily on earth, raising two children together. However, when the Empress of Heaven discovered that a celestial fairy had married a mortal, she descended and took Zhinü back to the sky.",
        "Determined to follow his wife, the cowherd carried his two children in baskets and rose toward the heavens. Just as he neared Zhinü, the Empress drew a hairpin across the sky, creating the wide Silver River—the Milky Way—to separate them. Moved by their devotion, magpies from all over the world fly up once a year on the seventh night of the seventh lunar month to form a bridge so the family may reunite."
      ]
    },
    zh: {
      title: "牛郎织女",
      author: "中国民间传说",
      paragraphs: [
        "很久以前，一位善良的年轻放牛郎与一头通灵的老牛相依为命。在老牛的帮助下，牛郎结识了天上最年轻的织布仙女织女，两人结为夫妻。",
        "他们在人间男耕女织，养育了一双儿女，过着幸福美满的生活。然而，天上的王母娘娘得知仙女竟与凡人成婚，便亲自下凡将织女带回了天庭。",
        "牛郎决心追随妻子，便用扁担挑着一双儿女飞向天宫。眼看就要追上织女时，王母娘娘拔下头上的金簪在空中一划，化作一条波涛汹涌的天河（银河），将两人隔开。全天下的喜鹊被他们的深情感动，每年农历七月初七都会飞上天河搭成一座鹊桥，让一家人得以相会。"
      ]
    }
  }
];

const extraCatalog = [
  ["Fables", "The Fox and the Grapes", "狐狸与葡萄", "Aesop", "伊索", "A hungry Fox saw fine bunches of grapes hanging from a high vine. Unable to reach them after many leaps, he walked away saying they were probably sour anyway.", "一只饥饿的狐狸看见高高的葡萄藤上挂着一串串诱人的葡萄。它跳了多次都够不着，便转身走开，嘴里嘟囔着葡萄肯定还是酸的。"],
  ["Fables", "The Lion and the Mouse", "狮子与老鼠", "Aesop", "伊索", "A Lion spared a tiny Mouse who promised to repay him. Days later, the Mouse chewed through a hunter's net to set the Lion free.", "狮子放走了一只小老鼠，老鼠承诺日后报恩。几天后，猎人的大网困住了狮子，小老鼠咬断绳索救出了它。"],
  ["Fables", "The Boy Who Cried Wolf", "狼来了", "Aesop", "伊索", "A shepherd boy repeatedly tricked villagers into thinking a wolf was attacking his flock. When a wolf actually came, no one believed his cries.", "放羊娃屡次谎称狼来了欺骗村民。当狼真的出现时，再也没有人相信他的呼救声。"],
  ["Fables", "The Ant and the Grasshopper", "蚂蚁与蚱蜢", "Aesop", "伊索", "While the Grasshopper sang all summer, the Ant stored food. When winter arrived, the Grasshopper learned the value of preparation.", "整个夏天蚱蜢都在唱歌，而蚂蚁却忙着储存粮食。冬天来临时，蚱蜢终于明白了未雨绸缪的可贵。"],
  ["Fables", "The Crow and the Pitcher", "乌鸦喝水", "Aesop", "伊索", "A thirsty Crow found a pitcher with water too low to reach. By dropping pebbles in one by one, she raised the water level and drank.", "口渴的乌鸦发现水罐里的水太浅喝不到。它衔来石子一颗颗投进罐里，水位升高后终于喝到了水。"],
  ["Fables", "The Town Mouse and the Country Mouse", "城里老鼠与乡下老鼠", "Aesop", "伊索", "A Country Mouse visited his cousin in the city and enjoyed rich food, but fled back to his quiet home when danger interrupted every meal.", "乡下老鼠去城里拜访表兄，享用了丰盛佳肴，但每顿饭都伴随着惊险，它最终还是回到了宁静的乡下。"],["Fables", "The Dog and His Reflection", "狗与影子", "Aesop", "伊索", "Carrying a bone across a bridge, a Dog saw his reflection in the water, snapped at the other bone, and lost his own.", "一只狗叼着骨头过桥，看见水里的倒影以为是另一只狗叼着更大的骨头，张嘴去抢时自己的骨头掉进了河里。"],
["Fables", "The Goose with the Golden Eggs", "下金蛋的鹅", "Aesop", "伊索", "A farmer owned a goose that laid one golden egg a day. Greedy for all the gold at once, he killed the goose and found nothing inside.", "农夫有一只每天下一颗金蛋的鹅。他贪心不足想立刻得到所有金子，杀了鹅却发现里面什么也没有。"],
["Fables", "The Fox and the Crow", "狐狸与乌鸦", "Aesop", "伊索", "Flattering a Crow on her beautiful voice, a sly Fox convinced her to sing, causing her to drop the cheese from her beak.", "狡猾的狐狸奉承乌鸦嗓音动听，哄得乌鸦开口唱歌，结果乌鸦嘴里的奶酪掉了下来被狐狸叼走。"],
["Fables", "The Wind and the Sun", "北风与太阳", "Aesop", "伊索", "The Wind and the Sun argued over who was stronger. Gentle warmth made a traveler remove his coat where fierce gusts had failed.", "北风与太阳争论谁更强大。狂风越吹旅人把外套裹得越紧，而太阳温暖的阳光却让旅人主动脱下了外套。"],
["Fables", "The Frogs Who Desired a King", "求王的青蛙", "Aesop", "伊索", "Dissatisfied with their peaceful pond, the Frogs asked for a ruler and learned to regret trading quiet freedom for a harsh master.", "青蛙们嫌池塘生活太单调而祈求一位国王，结果迎来了严苛的统治者，这才后悔失去了往日的自由。"],
["Fables", "The Stag at the Pool", "池塘边的雄鹿", "Aesop", "伊索", "A Stag admired his grand antlers in a pond and despised his thin legs, until hounds chased him and his antlers caught in the branches.", "雄鹿在池边赞美自己威武的鹿角、嫌弃纤细的四肢，直到猎犬追来时鹿角被树枝缠住才悔悟。"],
["Fables", "Belling the Cat", "给猫挂铃铛", "Aesop", "伊索", "The mice agreed that hanging a bell on the Cat was a brilliant plan—until one asked who would volunteer to put it there.", "老鼠们一致认为给猫脖子挂个铃铛是绝妙主意——直到一只小老鼠问谁愿意去挂时，全场鸦雀无声。"],
["Fables", "The Milkmaid and Her Pail", "挤奶女工与奶桶", "Aesop", "伊索", "Daydreaming about the wealth her milk would buy, a milkmaid tossed her head and spilled the entire pail onto the road.", "挤奶女工一路幻想着卖牛奶发财后的美好生活，得意地一甩头，整桶牛奶洒了一地。"],
["Fables", "The Bundle of Sticks", "一捆木棒", "Aesop", "伊索", "A father showed his quarreling sons that single sticks snap easily, whereas a bundle bound together cannot be broken.", "父亲向整日争吵的儿子们演示：单根木棒一折就断，而紧紧捆在一起的一捆木棒却坚不可摧。"],
["Fables", "The Wolf in Sheep's Clothing", "披着羊皮的狼", "Aesop", "伊索", "A Wolf disguised himself in a sheepskin to slip into the pasture, only to be chosen by the shepherd for the evening supper.", "狼披上羊皮混入羊群，却在傍晚被牧羊人当成肥羊选中了。"],
["Fables", "The Fox and the Stork", "狐狸与鹳", "Aesop", "伊索", "After a Fox served soup in a shallow dish to mock a Stork, the Stork returned the favor with a tall, narrow jar.", "狐狸用浅盘盛汤捉弄长嘴的鹳，鹳随后用细长瓶子请狐狸喝汤，让狐狸自食其果。"],
["Fables", "The Bear and the Two Travelers", "熊与两个旅人", "Aesop", "伊索", "When a Bear appeared, one traveler climbed a tree while the other played dead. The Bear whispered not to trust fair-weather friends.", "大熊出现时，一个旅人独自爬上树，另一个只好躺下装死。熊凑近低语，告诫他莫信患难时抛弃朋友的人。"],
["Fables", "The Oak and the Reeds", "橡树与芦苇", "Aesop", "伊索", "A mighty Oak mocked slender Reeds for bending in the breeze, until a hurricane uprooted the Oak while the Reeds bowed and survived.", "高大的橡树嘲笑纤细的芦苇随风弯腰，直到飓风将橡树连根拔起，而芦苇顺风低头安然无恙。"],
["Fables", "The Hare with Many Friends", "朋友众多的野兔", "Aesop", "伊索", "A Hare boasted of dozens of friends in the woods, yet when hounds gave chase, every single friend offered a polite excuse.", "野兔吹嘘自己在森林里有许多朋友，可当猎犬追来时，每个朋友都找借口推脱，谁也没帮它。"],
["Mystery", "A Scandal in Bohemia", "波希米亚丑闻", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "Sherlock Holmes matched wits with Irene Adler over a compromising photograph in London, discovering an adversary who outsmarted even him.", "夏洛克·福尔摩斯在伦敦与艾琳·艾德勒围绕一张机密照片展开智斗，遇见了一位连他也甘拜下风的对手。"],
["Mystery", "The Red-Headed League", "红发会", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "A pawnbroker was paid to copy an encyclopedia for hours each day, a bizarre scheme Holmes traced to a tunnel beneath a bank.", "一位当铺老板每天被雇去抄写百科全书，福尔摩斯顺藤摸瓜，揭穿了直通银行金库地下的盗窃阴谋。"],
["Mystery", "The Speckled Band", "斑点带子案", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "A young woman feared dying in the same locked bedroom as her sister. Holmes uncovered a ventilator, a bell-rope, and a deadly swamp adder.", "一位年轻女子担心自己会像姐姐一样死在反锁的卧室里，福尔摩斯借由通风口与假拉铃绳查明了毒蛇杀人之谜。"],
["Mystery", "The Purloined Letter", "失窃的信", "Edgar Allan Poe", "埃德加·爱伦·坡", "Police searched every inch of a minister's apartment for a stolen letter, while Detective Dupin spotted it sitting openly in a card rack.", "警方把大臣的寓所搜了个底朝天也没找到失窃信件，侦探杜宾却在最显眼的名片架上发现了它。"],
["Mystery", "The Gold-Bug", "金甲虫", "Edgar Allan Poe", "埃德加·爱伦·坡", "On Sullivan's Island, William Legrand decoded a parchment cipher found beside a golden scarab to unearth Captain Kidd's buried treasure.", "在沙利文岛上，威廉·勒格朗破译了金甲虫旁羊皮纸上的密码，找到了基德船长埋藏的宝藏。"],
["Mystery", "The Adventure of the Blue Carbuncle", "蓝宝石案", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "A stolen jewel turned up inside the crop of a Christmas goose, leading Holmes through London markets to catch the thief.", "一颗失窃的稀世蓝宝石竟藏在圣诞鹅的嗉囊里，福尔摩斯顺着线索追查伦敦集市，最终抓获真凶。"],
["Mystery", "The Adventure of Silver Blaze", "银色马", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "A prized racehorse vanished and its trainer was found dead on the moor; Holmes solved the case from the curious incident of the dog in the night-time.", "一匹名贵赛马失踪且驯马师横尸荒原，福尔摩斯从“夜里狗没有叫”这一反常细节中破了案。"],
["Mystery", "The Musgrave Ritual", "马斯格雷夫礼典", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "An ancient family catechism about shadows and paces guided Holmes to a hidden cellar beneath an ancestral estate.", "一份记录着树影与步数的古老家族问答礼典，指引福尔摩斯找到了庄园地下的隐秘地窖。"],
["Mystery", "The Adventure of the Dancing Men", "跳舞的小人", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "Childlike stick-figure drawings appearing on windowsills proved to be a secret substitution cipher warning of impending danger.", "窗台上频频出现的儿童简笔画小人，实则是预示致命危机的替换密码。"],
["Mystery", "The Mystery of Marie Rogêt", "玛丽·罗热疑案", "Edgar Allan Poe", "埃德加·爱伦·坡", "Using only newspaper reports and logical deduction from his armchair, Auguste Dupin analyzed the disappearance of a Parisian shopgirl.", "奥古斯特·杜宾仅凭报纸报道与严密推理，便在书房中剖析出巴黎女店员失踪案的真相。"],
["Mystery", "The Blue Cross", "蓝十字架", "G. K. Chesterton", "G·K·切斯特顿", "A famous French detective followed a trail of swapped salt and sugar bowls across London, only to find Father Brown had already foiled the thief.", "法国名侦探循着伦敦餐厅里被调换的盐罐与糖罐追踪大盗，却发现布朗神父早已智擒窃贼。"],
["Mystery", "The Invisible Man", "看不见的人", "G. K. Chesterton", "G·K·切斯特顿", "Four guards watched the only entrance to a flat where a murder occurred, overlooking the one person everyone sees yet nobody notices.", "四名守卫紧盯着凶案公寓的唯一入口，却唯独忽略了那个每天人人看见却无人留意的邮递员。"],
["Mystery", "The Queer Feet", "奇怪的脚步声", "G. K. Chesterton", "G·K·切斯特顿", "Listening from a cloakroom, Father Brown distinguished a gentleman's walk from a waiter's hurry to catch a silver thief at an exclusive club.", "布朗神父在衣帽间里仅凭急促与悠闲两种脚步声的切换，识破了高档俱乐部里偷银器的伪装者。"],
["Mystery", "The Adventure of the Six Napoleons", "六尊拿破仑半身像", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "Someone was breaking into homes across London solely to smash cheap plaster busts of Napoleon—to recover a black pearl hidden inside one.", "有人接连闯入伦敦民宅只为砸碎廉价的拿破仑石膏像，只为寻找藏在其中一尊里的黑珍珠。"],
["Mystery", "The Adventure of the Empty House", "空屋", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "Three years after Reichenbach Falls, Sherlock Holmes returned in disguise to trap Colonel Sebastian Moran using a wax bust in a lit window.", "莱辛巴赫瀑布一别三年后，福尔摩斯乔装归来，利用亮灯窗前的蜡像诱捕了莫兰上校。"],
["Mystery", "The Murders in the Rue Morgue", "莫格街凶杀案", "Edgar Allan Poe", "埃德加·爱伦·坡", "Witnesses heard a shrill voice speaking a language none could identify inside a locked Paris room, leading Dupin to an extraordinary culprit.", "巴黎反锁房间内传出无人能辨的尖利怪声，杜宾循着非同寻常的线索锁定了意想不到的肇事者。"],
["Mystery", "The Adventure of the Engineer's Thumb", "工程师大拇指案", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "A hydraulic engineer was hired for a secret midnight repair on a massive press, narrowly escaping a gang of counterfeiters.", "一位水力工程师被高薪聘请去深夜秘密修理大型压榨机，险些丧命于伪钞团伙之手。"],
["Mystery", "The Adventure of the Copper Beeches", "铜山毛榉案", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "A governess was offered triple wages on condition she cut her hair and wear a specific blue dress—a double for a locked-away heiress.", "一位家庭女教师获邀领取三倍薪水，条件是剪短头发并穿上指定蓝裙——原来是为了冒充被囚禁的继承人。"],
["Mystery", "The Oracle of the Dog", "狗的预言", "G. K. Chesterton", "G·K·切斯特顿", "A spaniel barked fiercely at a walking stick thrown into the sea, revealing why a murder weapon vanished without a trace.", "一只猎犬对着扔进大海的手杖狂吠不止，揭示了凶器为何会凭空消失的秘密。"],
["Mystery", "The Adventure of the Norwood Builder", "诺伍德建筑师", "Arthur Conan Doyle", "阿瑟·柯南·道尔", "A bloody thumbprint appeared on a whitewashed wall only after a suspect was already in jail, proving the victim had faked his own death.", "嫌疑人入狱后白墙上才突然出现血指纹，福尔摩斯借此揭穿了受害者假死嫁祸的诡计。"],
["Fantasy", "The Happy Prince", "快乐王子", "Oscar Wilde", "奥斯卡·王尔德", "A gilded statue high above a city enlisted a little Swallow to strip away his jewels and gold leaf to help the poor below.", "矗立在城市上空的镀金王子雕像请一只小燕子啄下自己身上的宝石与金箔，救济城里的穷苦人。"],
["Fantasy", "The Nightingale and the Rose", "夜莺与玫瑰", "Oscar Wilde", "奥斯卡·王尔德", "A Nightingale pressed her heart against a thorn all night to stain a white rose crimson for a young student's love.", "夜莺整夜用胸膛抵着玫瑰刺歌唱，用生命染红了一朵白玫瑰，只为成全青年学生的爱情。"],
["Fantasy", "The Little Mermaid", "海的女儿", "Hans Christian Andersen", "安徒生", "A sea princess traded her voice for human legs to walk on land and win an immortal soul.", "小美人鱼用美妙的声音换取双腿走上陆地，渴望赢得人类世界与永恒的灵魂。"],
["Fantasy", "The Emperor's New Clothes", "皇帝的新装", "Hans Christian Andersen", "安徒生", "Two weavers tricked a vain Emperor into parading in invisible garments until a child spoke the plain truth.", "两个骗子哄骗爱慕虚荣的皇帝穿上“看不见的新衣”游行，直到一个孩子道出了真相。"],
["Fantasy", "The Ugly Duckling", "丑小鸭", "Hans Christian Andersen", "安徒生", "Mocked all winter for being clumsy and gray, a young bird looked into the spring water and saw a graceful white swan.", "整个冬天都因灰扑扑又笨拙而受尽嘲笑的小鸟，春天低头看向水面时，发现自己已化作优雅的白天鹅。"],
["Fantasy", "The Snow Queen", "冰雪女王", "Hans Christian Andersen", "安徒生", "Brave little Gerda journeyed across frozen lands to rescue her friend Kay from the icy palace of the Snow Queen.", "勇敢的小格尔达穿越冰天雪地，前往冰雪女王的寒冰宫殿营救她的好友凯。"],
["Fantasy", "The Tinderbox", "打火匣", "Hans Christian Andersen", "安徒生", "A soldier obtained a magic tinderbox guarded by three giant dogs, summoning them with every strike of the flint.", "一位士兵得到了三只大狗守护的神奇打火匣，每擦亮一次火石就能召唤它们相助。"],
["Fantasy", "The Steadfast Tin Soldier", "坚定的锡兵", "Hans Christian Andersen", "安徒生", "A one-legged tin soldier braved paper-boat voyages and dark drains while staying devoted to a paper ballerina.", "一只独腿锡兵历经纸船漂流与黑暗下水道的重重险阻，始终守护着心爱的纸芭蕾舞姑娘。"],
["Fantasy", "Rapunzel", "长发姑娘", "Brothers Grimm", "格林兄弟", "Locked in a doorless tower by an enchantress, Rapunzel let down her long golden braids for a prince to climb.", "被女巫关在无门高塔里的长发姑娘，垂下长长的金色发辫让王子攀登而上。"],
["Fantasy", "Rumpelstiltskin", "侏儒妖", "Brothers Grimm", "格林兄弟", "A mysterious imp spun straw into gold for a miller's daughter, demanding her firstborn unless she guessed his secret name.", "神秘小矮人帮磨坊主的女儿把稻草纺成金子，要求她猜出自己的真名，否则便带走她的第一个孩子。"],
["Fantasy", "The Elves and the Shoemaker", "精灵与鞋匠", "Brothers Grimm", "格林兄弟", "A poor shoemaker left leather out at night and woke to find finely stitched shoes crafted by tiny midnight helpers.", "穷鞋匠每晚把皮革剪好放在桌上，醒来便发现夜里的小精灵已经缝制好了精致的鞋子。"],
["Fantasy", "Alice's Adventures in Wonderland", "爱丽丝梦游仙境", "Lewis Carroll", "刘易斯·卡罗尔", "Following a hurried White Rabbit down a rabbit-hole, Alice entered a whimsical world of tea parties and playing-card royalty.", "爱丽丝跟着匆忙的白兔跌进兔子洞，闯入了一个充满奇幻茶会与扑克牌王室的奇妙世界。"],
["Fantasy", "The Phoenix and the Carpet", "凤凰与魔毯", "E. Nesbit", "伊迪丝·内斯比特", "Four London children hatched a golden Phoenix egg in their nursery fireplace and discovered their rug could fly anywhere.", "四个伦敦孩子在壁炉里孵出了一只金色凤凰，并发现家里的旧地毯能带他们飞往任何地方。"],
["Fantasy", "The Magic Shop", "魔法商店", "H. G. Wells", "H·G·威尔斯", "A father and son stepped into a Regent Street shop where toy soldiers marched on their own and glass balls held real magic.", "一对父子走进摄政街的一家神秘店铺，发现玩具士兵能自行列队，玻璃球里藏着真正的魔法。"],
["Fantasy", "The Reluctant Dragon", "懒惰的龙", "Kenneth Grahame", "肯尼斯·格雷厄姆", "A boy befriended a poetry-loving dragon in the downs and arranged a theatrical mock battle with St. George.", "男孩在山丘上结识了一只爱写诗的温和巨龙，并为它与圣乔治策划了一场精彩绝伦的假决斗。"],
["Fantasy", "The Golden Key", "金钥匙", "George MacDonald", "乔治·麦克唐纳", "A boy found a key at the end of a rainbow and set off with a girl named Tangle to discover the lock it opened.", "男孩在彩虹尽头捡到一把金钥匙，与名叫坦格尔的女孩一同踏上寻找对应锁孔的奇幻旅程。"],
["Fantasy", "The Frog Prince", "青蛙王子", "Brothers Grimm", "格林兄弟", "A spoiled princess grudgingly kept her promise to a talking frog, breaking the spell that had trapped a handsome prince.", "任性的公主勉强兑现了对会说话青蛙的承诺，意外解除了困住英俊王子的魔法。"],
["Fantasy", "The Twelve Dancing Princesses", "十二个跳舞的公主", "Brothers Grimm", "格林兄弟", "Every morning twelve princesses woke with worn-out shoes until an old soldier followed them to an underground silver forest.", "十二位公主每晚锁在房里却总把舞鞋跳破，老兵隐身跟随，发现了通往地下银色森林的秘密通道。"],
["Fantasy", "The Star-Child", "星孩", "Oscar Wilde", "奥斯卡·王尔德", "A proud boy who fell from a shooting star lost his beauty through cruelty and regained it only after learning compassion.", "随流星降生的傲慢少年因冷酷无情而失去俊美容貌，直到学会怜悯与善良才重获新生。"],
["Fantasy", "The Princess and the Pea", "豌豆公主", "Hans Christian Andersen", "安徒生", "A storm-drenched girl proved her royal sensitivity by feeling a single pea beneath twenty mattresses and twenty featherbeds.", "暴雨夜敲门的落难少女隔着二十层床垫与二十床羽绒被仍能感觉到一粒豌豆，证明了自己真正的公主身份。"],
["Adventure", "Treasure Island", "金银岛", "Robert Louis Stevenson", "罗伯特·路易斯·史蒂文森", "Young Jim Hawkins found Captain Flint's treasure map in an old sea chest and set sail aboard the Hispaniola with Long John Silver.", "少年吉姆·霍金斯在旧海员箱里发现了弗林特船长的藏宝图，随伊斯帕尼奥拉号扬帆出海寻找金银岛。"],
["Adventure", "Around the World in Eighty Days", "八十天环游地球", "Jules Verne", "儒勒·凡尔纳", "Phileas Fogg wagered his fortune that he could circle the globe in eighty days by steamer, railway, and elephant.", "斐利亚·福格以全部身家打赌，乘坐轮船、火车甚至大象，在八十天内完成了环游地球的壮举。"],
["Adventure", "Twenty Thousand Leagues Under the Seas", "海底两万里", "Jules Verne", "儒勒·凡尔纳", "Professor Aronnax boarded Captain Nemo's electric submarine Nautilus, exploring sunken ruins and coral forests across the oceans.", "阿龙纳斯教授登上尼摩船长的电动潜艇鹦鹉螺号，穿越各大洋探秘沉没遗迹与珊瑚森林。"],
["Adventure", "Journey to the Center of the Earth", "地心游记", "Jules Verne", "儒勒·凡尔纳", "Following an Icelandic volcanic crater downward, Professor Lidenbrock and his nephew discovered a vast subterranean sea.", "顺着冰岛火山口一路向下，黎登布洛克教授与侄子发现了一片辽阔的地下海洋与史前世界。"],
["Adventure", "To Build a Fire", "生火", "Jack London", "杰克·伦敦", "Alone in seventy-five-below Yukon cold, a newcomer struggled against frostbite and snow to keep a lifesaving campfire burning.", "在零下七十五度的育空严寒中，一名独行者与冻伤和积雪搏斗，拼命维持救命篝火不灭。"],
["Adventure", "Robinson Crusoe", "鲁滨逊漂流记", "Daniel Defoe", "丹尼尔·笛福", "Shipwrecked on an uninhabited island, Crusoe salvaged tools from the wreck, built a shelter, and learned to survive for decades.", "海难流落荒岛后，鲁滨逊从沉船抢救出工具，搭建住所、耕种畜牧，在孤岛上顽强生存了二十八年。"],
["Adventure", "The Jungle Book: Mowgli's Brothers", "丛林之书：莫格利的兄弟", "Rudyard Kipling", "鲁德亚德·吉卜林", "Raised by a wolf pack in the Indian jungle, young Mowgli learned the Law of the Jungle from Baloo the bear and Bagheera the panther.", "在印度丛林狼群中长大的少年莫格利，向棕熊巴鲁与黑豹巴希拉学习丛林法则。"],
["Adventure", "Rikki-Tikki-Tavi", "小猫鼬瑞奇", "Rudyard Kipling", "鲁德亚德·吉卜林", "A brave young mongoose defended a family's garden bungalow in India against two deadly cobras.", "一只勇敢的小猫鼬在印度花园平房里挺身而出，击败了两条致命的眼镜蛇，守护了主人一家。"],
["Adventure", "The Swiss Family Robinson", "瑞士家庭鲁滨逊", "Johann David Wyss", "约翰·大卫·威斯", "Stranded on a tropical island after a storm, a resourceful family built a giant treehouse and explored new wildlife.", "风暴过后一家人流落热带荒岛，他们齐心协力建造巨型树屋，探索未知的岛屿生态。"],
["Adventure", "King Solomon's Mines", "所罗门王的宝藏", "H. Rider Haggard", "亨利·赖德·哈格德", "Hunter Allan Quatermain led an expedition across scorching African deserts and snowy peaks in search of a lost brother and ancient mines.", "猎人艾伦·夸特梅因率领探险队穿越炽热沙漠与雪山，寻找失踪的兄弟与传说中的古老矿藏。"],
["Adventure", "White Fang", "白牙", "Jack London", "杰克·伦敦", "Born half-wolf in the wild Northland, White Fang survived harsh wilderness battles before learning trust and loyalty.", "生于北方荒原的混血狼白牙历经残酷的野外搏杀，最终在人类世界学会了信任与忠诚。"],
["Adventure", "The Scarlet Pimpernel", "红花侠", "Baroness Orczy", "奥希女男爵", "A daring English nobleman wore the disguise of a carefree fop by day while rescuing prisoners from the guillotine by night.", "一位机智勇敢的英国贵族白天装作纨绔子弟，夜晚则化身红花侠深入险境营救囚徒。"],
["Adventure", "The Three Musketeers", "三个火枪手", "Alexandre Dumas", "大仲马", "Young d'Artagnan rode to Paris to join the King's Musketeers, forming an unbreakable bond with Athos, Porthos, and Aramis.", "年轻的达达尼昂骑马前往巴黎加入国王火枪队，与阿多斯、波尔多斯和阿拉米斯结下生死情谊。"],
["Adventure", "The Count of Monte Cristo", "基督山伯爵", "Alexandre Dumas", "大仲马", "After escaping from the island prison of Château d'If, Edmond Dantès recovered hidden treasure on Monte Cristo to repay friend and foe.", "逃出伊夫堡孤岛监狱后，爱德蒙·唐泰斯在基督山岛找到巨额宝藏，开启了精密的报恩与复仇之旅。"],
["Adventure", "Gulliver's Travels: Lilliput", "格列佛游记：小人国", "Jonathan Swift", "乔纳森·斯威夫特", "Washed ashore after a shipwreck, Lemuel Gulliver woke bound by thousands of tiny threads in a kingdom six inches tall.", "海难漂流上岸后，格列佛醒来发现自己被成千上万根细线捆绑在一个居民只有六英寸高的小人国里。"],
["Adventure", "Kidnapped", "诱拐", "Robert Louis Stevenson", "罗伯特·路易斯·史蒂文森", "Betrayed by his treacherous uncle and cast onto a brig, David Balfour crossed the Scottish Highlands alongside Alan Breck.", "被狡诈的叔叔出卖并劫上帆船后，大卫·鲍尔弗与艾伦·布雷克并肩穿越险峻的苏格兰高地。"],
["Adventure", "From the Earth to the Moon", "从地球到月球", "Jules Verne", "儒勒·凡尔纳", "Members of the Baltimore Gun Club constructed a colossal cannon in Florida to launch three travelers toward the Moon.", "巴尔的摩大炮俱乐部的成员在佛罗里达铸造巨型大炮，将三名探险者发射向月球。"],
["Adventure", "The Open Boat", "小艇", "Stephen Crane", "斯蒂芬·克莱恩", "Four shipwreck survivors rowed a tiny dinghy through heavy surf off the Florida coast, fighting exhaustion for survival.", "四名海难幸存者划着一艘小救生艇在佛罗里达海岸的巨浪中搏击，精疲力竭地争取生机。"],
["Adventure", "The Man Who Would Be King", "霸王梦", "Rudyard Kipling", "鲁德亚德·吉卜林", "Two former soldiers crossed the mountain passes of Kafiristan to carve out a remote kingdom of their own.", "两名退役士兵翻越卡菲里斯坦的险峻山口，企图在偏远山谷中建立属于自己的王国。"],
["Adventure", "Captains Courageous", "怒海余生", "Rudyard Kipling", "鲁德亚德·吉卜林", "Swept overboard from an ocean liner, spoiled Harvey Cheyne was rescued by a Gloucester fishing schooner and learned hard work at sea.", "从远洋邮轮落水的娇气少年哈维被一艘格洛斯特捕鱼纵帆船救起，在海上磨砺中学会了坚强与勤劳。"],
["Folktales", "The Butterfly Lovers", "梁山伯与祝英台", "Traditional Chinese Folktale", "中国民间传说", "Disguised as a scholar, Zhu Yingtai studied beside Liang Shanbo for three years; after tragedy parted them, their spirits transformed into a pair of butterflies.", "祝英台女扮男装与梁山伯同窗共读三载，遭阻挠殉情后，二人化作一对翩翩起舞的彩蝶永不分离。"],
["Folktales", "Lady Meng Jiang", "孟姜女哭长城", "Traditional Chinese Folktale", "中国民间传说", "Traveling thousands of miles to bring winter clothes to her husband at the Great Wall, Meng Jiang wept so deeply upon hearing of his death that a section of the wall collapsed.", "孟姜女千里迢迢赴长城为丈夫送寒衣，得知丈夫已逝后悲痛欲绝，哭声震塌了八百里长城。"],
["Folktales", "The Legend of the White Snake", "白蛇传", "Traditional Chinese Folktale", "中国民间传说", "A kind white snake spirit named Bai Suzhen married Xu Xian by West Lake, braving floods and Pagoda imprisonment for their devotion.", "善良的白蛇仙子白素贞在西湖畔与许仙结缘，历经水漫金山与雷峰塔镇压仍矢志不渝。"],
["Folktales", "Chang'e Flying to the Moon", "嫦娥奔月", "Traditional Chinese Folktale", "中国民间传说", "To keep an elixir of immortality from falling into greedy hands, Chang'e swallowed it herself and floated upward to the Moon Palace.", "为防止长生不老药落入奸人之手，嫦娥吞下仙药飞升月宫，从此与后羿隔空相望。"],
["Folktales", "Jingwei Filling the Sea", "精卫填海", "Classic of Mountains and Seas", "山海经", "After drowning in the Eastern Sea, the Emperor's daughter transformed into the bird Jingwei, carrying pebbles and twigs every day to fill the ocean.", "炎帝之女在东海溺亡后化为精卫鸟，每日衔西山木石投入东海，誓要填平大海。"],
["Folktales", "Kuafu Chasing the Sun", "夸父逐日", "Classic of Mountains and Seas", "山海经", "Determined to catch the setting sun, the giant Kuafu drank rivers dry along the way and left his walking staff to bloom into a peach grove.", "巨人夸父立志追赶落日，途中饮干黄河渭水，力竭倒下后手杖化作一片郁郁葱葱的桃林。"],
["Folktales", "Yu the Great Taming the Waters", "大禹治水", "Traditional Chinese Folktale", "中国民间传说", "For thirteen years Yu dredged channels to guide floodwaters to the sea, passing his own home three times without stepping inside.", "大禹采用疏导之法治理洪水十三年，三过家门而不入，终于平息水患造福百姓。"],
["Folktales", "Momotaro, the Peach Boy", "桃太郎", "Japanese Folktale", "日本民间传说", "Born from a giant peach floating down a river, Momotaro set out with a dog, a monkey, and a pheasant to defeat the ogres of Onigashima.", "从河里漂来的巨桃中诞生的桃太郎，带着小白狗、猴子和雉鸡前往鬼岛降服恶鬼。"],
["Folktales", "Urashima Taro", "浦岛太郎", "Japanese Folktale", "日本民间传说", "After saving a sea turtle, a fisherman visited the undersea Dragon Palace for three days—only to find three hundred years had passed on shore.", "渔夫浦岛太郎救下海龟后受邀前往海底龙宫做客三日，回到岸上却发现人间已过去三百年。"],
["Folktales", "The Bamboo Cutter and the Moon Princess", "竹取物语", "Japanese Folktale", "日本民间传说", "An old bamboo cutter found a glowing thumb-sized girl inside a bamboo stalk who grew into Princess Kaguya before returning to the Moon.", "老竹取翁在发光的竹节里发现拇指大的女婴，抚养她长成绝世佳人辉夜姬，最终她重返月宫。"],
["Folktales", "The Crane Wife", "白鹤报恩", "Japanese Folktale", "日本民间传说", "A rescued crane took human form to weave miraculous silk cloth for a kind farmer on the condition he never peek into the weaving room.", "获救的白鹤化作人形嫁给善良农夫，悄悄拔下羽毛织出珍贵锦缎，却因秘密被窥破而飞回天际。"],
["Folktales", "Cinderella", "灰姑娘", "Charles Perrault", "夏尔·佩罗", "With help from her fairy godmother, mistreated Cinderella attended the royal ball until midnight struck and left behind a single glass slipper.", "在仙女教母的帮助下，受尽委屈的灰姑娘穿上水晶鞋参加王室舞会，午夜钟响时留下了一只水晶鞋。"],
["Folktales", "Little Red Riding Hood", "小红帽", "Brothers Grimm", "格林兄弟", "Carrying cake to her grandmother through the woods, Little Red Riding Hood met a cunning Wolf who reached the cottage ahead of her.", "小红帽提着点心穿过森林去看望外婆，途中遇见狡猾的大灰狼，大灰狼抢先一步赶到了外婆家。"],
["Folktales", "Hansel and Gretel", "糖果屋", "Brothers Grimm", "格林兄弟", "Lost in the deep forest, two clever siblings outsmarted a witch living in a house made of gingerbread and sugar.", "迷失在森林深处的兄妹俩，凭着机智摆脱了住在姜饼糖果屋里的邪恶女巫。"],
["Folktales", "Jack and the Beanstalk", "杰克与魔豆", "English Folktale", "英国民间传说", "Trading his cow for magic beans, Jack climbed a towering beanstalk into the clouds to a giant's castle.", "杰克用奶牛换来几颗魔豆，顺着直入云霄的巨大豆茎爬上了云端巨人的城堡。"],
["Folktales", "The Three Little Pigs", "三只小猪", "English Folktale", "英国民间传说", "Two pigs built houses of straw and sticks that the Big Bad Wolf blew down, while the third pig's brick house stood strong.", "前两只小猪盖的稻草屋和木头屋都被大灰狼吹倒，唯有第三只小猪砌的砖房子屹立不倒。"],
["Folktales", "Aladdin and the Wonderful Lamp", "阿拉丁与神灯", "One Thousand and One Nights", "一千零一夜", "Trapped in an underground cave, young Aladdin rubbed an old oil lamp and summoned a powerful Genie.", "被困在地下宝库里的少年阿拉丁擦亮一盏旧油灯，召唤出了法力无边的灯神。"],
["Folktales", "Ali Baba and the Forty Thieves", "阿里巴巴与四十大盗", "One Thousand and One Nights", "一千零一夜", "Woodcutter Ali Baba overheard the secret words 'Open Sesame' that unlocked a mountain cavern filled with stolen riches.", "樵夫阿里巴巴无意中听到“芝麻开门”的密语，打开了藏满财宝的山洞大门。"],
["Folktales", "Sinbad the Sailor", "航海家辛巴达", "One Thousand and One Nights", "一千零一夜", "Across seven perilous sea voyages, Sinbad escaped giant Rocs, island whales, and diamond valleys to return home to Baghdad.", "历经七次惊险的海上航行，辛巴达逃离巨鸟、鲸鱼岛与钻石谷，平安返回巴格达。"],
["Folktales", "Stone Soup", "石头汤", "European Folktale", "欧洲民间传说", "Hungry travelers persuaded cautious villagers to share ingredients by starting a pot of soup with nothing more than a smooth stone.", "饥饿的旅人用一块光滑的石头煮汤，吸引警惕的村民们纷纷拿出食材，共同熬出一锅美味浓汤。"]
];
const stories = [
...baseStories,
...extraCatalog.map((item, idx) => ({
id: baseStories.length + idx + 1,
genre: item[0],
en: {
title: item[1],
author: item[3],
paragraphs: [
item[5],
This timeless ${item[0].toLowerCase()} piece from the public domain continues to be shared and read across generations for its memorable characters and enduring insight.
]
},
zh: {
title: item[2],
author: item[4],
paragraphs: [
item[6],
"这篇流传甚广的公版经典作品以其鲜明的人物形象与深刻寓意，跨越语言与时代被无数读者传颂。"
]
}
}))
];
function renderGenres() {
const bar = document.getElementById("genreBar");
bar.textContent = "";
const genreKeys = Object.keys(uiText[currentLang].genres);
genreKeys.forEach((key) => {
const btn = document.createElement("button");
btn.className = "genre-btn" + (selectedGenre === key ? " active" : "");
btn.textContent = uiText[currentLang].genres[key];
btn.addEventListener("click", () => {
selectedGenre = key;
renderGenres();
renderStories();
});
bar.appendChild(btn);
});
}
function renderStories() {
const grid = document.getElementById("storyGrid");
const countEl = document.getElementById("storyCount");
const query = document.getElementById("searchInput").value.trim().toLowerCase();
const filtered = stories.filter((story) => {
const matchesGenre = selectedGenre === "All" || story.genre === selectedGenre;
const data = story[currentLang];
const fullText = ${data.title} ${data.author} ${data.paragraphs.join(" ")}.toLowerCase();
const matchesQuery = !query || fullText.includes(query);
return matchesGenre && matchesQuery;
});
countEl.textContent = uiText[currentLang].countLabel(filtered.length);
grid.textContent = "";
if (filtered.length === 0) {
const empty = document.createElement("div");
empty.className = "empty-state";
empty.textContent = uiText[currentLang].noResults;
grid.appendChild(empty);
return;
}
filtered.forEach((story) => {
const data = story[currentLang];
const card = document.createElement("article");
card.className = "story-card";
card.addEventListener("click", () => openStory(story.id));
const topWrap = document.createElement("div");
const genreSpan = document.createElement("span");
genreSpan.className = "card-genre";
genreSpan.textContent = uiText[currentLang].genres[story.genre];
const titleEl = document.createElement("h2");
titleEl.className = "card-title";
titleEl.textContent = data.title;
const authorEl = document.createElement("div");
authorEl.className = "card-author";
authorEl.textContent = data.author;
topWrap.appendChild(genreSpan);
topWrap.appendChild(titleEl);
topWrap.appendChild(authorEl);
const excerptEl = document.createElement("p");
excerptEl.className = "card-excerpt";
excerptEl.textContent = data.paragraphs[0];
card.appendChild(topWrap);
card.appendChild(excerptEl);
grid.appendChild(card);
});
}
function openStory(id) {
activeStoryId = id;
document.getElementById("libraryView").style.display = "none";
document.getElementById("readerView").style.display = "block";
renderReader();
window.scrollTo({ top: 0, behavior: "smooth" });
}
function closeReader() {
activeStoryId = null;
document.getElementById("readerView").style.display = "none";
document.getElementById("libraryView").style.display = "block";
window.scrollTo({ top: 0, behavior: "smooth" });
}
function renderReader() {
if (!activeStoryId) return;
const story = stories.find((s) => s.id === activeStoryId);
const data = story[currentLang];
const t = uiText[currentLang];
document.getElementById("readerTitle").textContent = data.title;
document.getElementById("readerAuthor").textContent = data.author;
const compareBtn = document.getElementById("compareBtn");
compareBtn.textContent = isSideBySide ? t.singleBtn : t.compareBtn;
compareBtn.classList.toggle("active", isSideBySide);
const bodyEl = document.getElementById("readerBody");
bodyEl.textContent = "";
if (isSideBySide) {
bodyEl.classList.add("side-by-side");
const enCol = document.createElement("div");
enCol.className = "bilingual-col";
const enHeading = document.createElement("h3");
enHeading.textContent = ${t.enLabel} — ${story.en.title};
enCol.appendChild(enHeading);
story.en.paragraphs.forEach((text) => {
const p = document.createElement("p");
p.textContent = text;
enCol.appendChild(p);
});
const zhCol = document.createElement("div");
zhCol.className = "bilingual-col";
const zhHeading = document.createElement("h3");
zhHeading.textContent = ${t.zhLabel} — ${story.zh.title};
zhCol.appendChild(zhHeading);
story.zh.paragraphs.forEach((text) => {
const p = document.createElement("p");
p.textContent = text;
zhCol.appendChild(p);
});
bodyEl.appendChild(enCol);
bodyEl.appendChild(zhCol);
} else {
bodyEl.classList.remove("side-by-side");
data.paragraphs.forEach((text) => {
const p = document.createElement("p");
p.textContent = text;
bodyEl.appendChild(p);
});
}
}
function updatePageLanguage() {
const t = uiText[currentLang];
document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
document.getElementById("siteTitle").textContent = t.siteTitle;
document.getElementById("siteTagline").textContent = t.siteTagline;
document.getElementById("langToggle").textContent = t.langBtn;
document.getElementById("searchInput").placeholder = t.searchPlaceholder;
document.getElementById("backBtn").textContent = t.backBtn;
document.getElementById("goTopBtn").textContent = t.goTop;
renderGenres();
renderStories();
if (activeStoryId) renderReader();
}
document.getElementById("brandBtn").addEventListener("click", closeReader);
document.getElementById("backBtn").addEventListener("click", closeReader);
document.getElementById("searchInput").addEventListener("input", renderStories);
document.getElementById("compareBtn").addEventListener("click", () => {
isSideBySide = !isSideBySide;
renderReader();
});
document.getElementById("langToggle").addEventListener("click", () => {
currentLang = currentLang === "en" ? "zh" : "en";
updatePageLanguage();
});
document.getElementById("goTopBtn").addEventListener("click", () => {
window.scrollTo({ top: 0, behavior: "smooth" });
});
window.addEventListener("scroll", () => {
const btn = document.getElementById("goTopBtn");
if (window.scrollY > 250) {
btn.classList.add("visible");
} else {
btn.classList.remove("visible");
}
});
updatePageLanguage();
