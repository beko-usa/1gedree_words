document.addEventListener('DOMContentLoaded', () => {
    // DOM要素の取得
    const wordDisplay = document.getElementById('word-display');
    const optionsContainer = document.getElementById('options-container');
    const messageArea = document.getElementById('message-area');
    const questionCounter = document.getElementById('question-counter');
    const timerDisplay = document.getElementById('timer');
    const startButton = document.getElementById('start-button');
    const gameModeDisplay = document.getElementById('game-mode-display');
    const resultImage = document.getElementById('result-image');

    // ゲームの状態変数
    let wordList = [];
    let questions = [];
    let currentQuestionIndex = 0;
    let correctAnswers = 0;
    let timerInterval;
    let startTime;
    let gameMode; // 'en-to-jp' or 'jp-to-en'
    let stage1Time = 0;
    const TOTAL_QUESTIONS_PER_STAGE = 20;

    // --- データ読み込み ---
    function loadWords() {
        const wordData = `a,一つ
a,..に (..) する
about,・・について、・・に関する
activity,活動
actor,俳優、(女性をふくむ) 俳優
after,・・の あとに (で)
afternoon,午後
again,もう一度、再び、また
against,反対
age,年齢
album,アルバム
all,全部、全て、みんな
along,・・に 沿って
also,・・もまた、そのうえ
am,・・です、・・だ
American,アメリカ人
and,と、そして
animal,動物
another,別の、もう一つの
any,(疑問文などで) いくらかの、何らかの
anywhere,どこでも (・・ない)
April,4月
apple,りんご
apron,エプロン
are,・・です、・・だ
area,区域、場所、地域
around,・・の近くに
art,芸術、美術
artist,芸術家、芸能人
as,・・として
Asian,アジア人
ask,(・・に) たずねる、質問する
at,・・に、・・で
August,8月
Australia,オーストラリア
autumn,秋
away,離れて、去って
back,戻って、返して
bad,悪い、よくない、ひどい
badminton,バドミントン
bag,かばん、バッグ、ふくろ
ball,ボール、球
band,集団、バンド
baseball,野球
bath,入浴
be,・・である、・・になる
beach,浜、海辺
bean,豆
beat,どきどきする
beautiful,美しい
became,become の過去形
become,・・になる
before,・・の前に (の)
behind,・・の後ろに
bench,ベンチ
bike,自転車
bird,鳥
birth,誕生
black,黒の
blue,青い
blog,ブログ
bob,男の子の名前
book,本
born,生まれた
borrow,・・を借りる
bottle,びん
box,箱
boy,男の子
brave,勇敢な
break,休憩する
brown,茶色い
bug,虫
bus,バス
busy,忙しい
by,・・によって
candy,キャンディ、菓子
cannot,..することができない
cap,ふた、(縁のない) 帽子
care,心配、配慮
care,..を気にかける
take care of,..を世話する、・・に気をつける
careful,注意深い
be careful with,..の扱いに気をつける
chair,いす
cheer,..を応援する、元気が出る
cheer up,..を元気にする
cheese,チーズ
child,子ども、児童
children,child の複数形
chorus,コーラス
choose,..を選ぶ、選択する
city,市、都市、都会
city hall,市役所
class,組、学級、授業
climb,..に (..にそって) 登る
climber,登山家、(木登りなどの) 登る人
clock,時計
club,クラブ、部
coach,コーチ
coin,硬貨、コイン
cold,寒い、冷たい、風邪
collect,..を集める
color,色
come in,入る
comic book,漫画
comic storytelling,漫画の語り
concert,演奏会、コンサート
cook,料理する
cook,料理人
could,..することができた
country,国、いなか
course,進路、方向
count,..を数える
count down,..の数を数える
cousin,いとこ、はとこ
cricket,クリケット
crowd,群衆、人ごみ
crowded,人がごったがえった、混雑した
curry,カレー
cushion,クッション、ざぶとん
cute,かわいい
dance,踊る
dance,ダンス、踊り
dancing,ダンス
date,日付、期日
day,日、昼間
dear,親愛な、いとしい
December,12月
decorate,..を飾る
delicious,おいしい
desk,机、デスク
dessert,デザート
detail,細部、詳細
Diana,ダイアナ (女性名)
did,do の過去形
different,異なった、いろいろな
difficult,難しい、困難な
diving,飛び込み、ダイビング
do,..をする
doctor,医者
dog,犬
dollar,ドル
door,戸、ドア
down,..の下に
down,..の下に
drink,..を飲む
drink,飲み物
drop,..を落とす
during,..の間に
each,それぞれの、各々の
early,早く
early,早い
easily,容易に、簡単に
eight,8
eighteenth,18番目の
eighty,80
elementary school,小学校
elephant,象
eleventh,11番目の
end,終わり
end,..を終える
English,英語 英語の
enjoy,..を楽しむ
ethnic,民族的な
Euan Craig,ユアン・クレイグ (男性名)
evening,夕方、晩
event,できごと、行事
ever,かつて、これまでに
every,すべての、毎・・ごとに
everyday,毎日の
everyone,みんな、だれでも
excited,わくわくした
excuse me,すみません、失礼ですが
eye,目
face,顔
face,..に面する
fail,失敗する
fall,落ちる
fall,秋
famous,有名な
family,家族
fan,ファン
fast,速い
fast,速く
favorite,お気に入りの
favorite,お気に入りのもの
February,2月
feel,..に感じる
felt,feel の過去形
festival,祭り、フェスティバル
fever,熱
field,野原、競技場
fifteen,15 15の
fifteenth,15番目の
fifth,5番目の
fifty,50 50の
Filipino,フィリピン人
firework,花火
first,最初の
fish,魚、(数にかかわらず) 魚
fish,魚をとる
five,5 5の
food,食べ物
foot,足
football,フットボール
for,・・のために、・・に,・・の間
foreign,外国の
forget,..を忘れる
forget,忘れる
fork,フォーク
four,4 4の
fourteen,14 14の
fourth,4番目の
Friday,金曜日
friend,友人、友達
from,・・から
front,前部
fruit,果物、果実
full,いっぱいの、満腹の
fun,楽しみ、おもしろさ
future,将来、未来
game,ゲーム、試合
gave,give の過去形
girl,女の子
give,..を与える
give up,あきらめる
give in,・・に屈服する
glad,うれしい
globally,世界的に
go,行く
go up,上がる
go along,..に沿って進む
go up and down,上下する
good,良い、上手な
Good job,よくやった
goodness,善良さ、やさしさ
grandfather,祖父
grandma,おばあちゃん
grandmother,祖母
grass,草
green,緑の、名,緑
greet,..にあいさつする
group,グループ、団体
guess,..を推測する
guitar,ギター
gym,体育館
had,have の過去形
half,半分 半分の
hand,手
hand,..を手渡す
happen,起こる、生じる
happy,幸せな、楽しい
Happy New Year,新年おめでとう
hard,難しい、堅い
has,have の三単現現在形
hat,(縁のある) 帽子
have,..を持っている
have,..を食べる、飲む
have,..を病気にかかっている
he,彼
headache,頭痛
hear,..が聞こえる
hello,こんにちは
help,..を手伝う
help,手伝い
help,手伝う、助ける
help with,..を・・の面で手伝う
here,ここに
Here is,ここに・・があります
Here are,ここに・・があります
hers,彼女のもの
hey,やあ、おい、ちょっと
hi,やあ、こんにちは
high,高い
high school,高校
him,彼を
his,彼の
his,彼のもの
history,歴史
home,家、家庭
home,家に
homework,宿題
hope,..だとよいと思う
hospital,病院
hour,時間
house,家、住宅
How,どのように
How about,・・についてはどうですか
How many,いくつ
hundred,100(の)
hurry,急ぐ
I,私（は）
ice cream,アイスクリーム
idea,考え、アイデア
important,重要な
in,・・の中に
in,（位置）・・の中に（で）
information,情報
interest,..に興味を持たせる
interesting,おもしろい
introduce,..を紹介する
it,それは
jail,刑務所
Japan,日本
Japanese,日本人 日本語の
jet,ジェット機
job,仕事
join,..に加わる、参加する
June,6月
July,7月
junior,年下の、下級の
just,ちょうど、ちょうど今
Kenya,ケニア
kind,親切な、やさしい
king,王、国王
kite,たこ、凧揚げ
kiwi,キウイ(動物名)
kiwifruit,キウイフルーツ
know,..を知っている、わかる
know about,..について知っている
lake,湖、湖水
language,言語、言葉
later,あとで、のちに
let's,・・しよう
life,生命、生活
like,..のような、・・に似た
like,..を好む、・・に似た
lily,ユリ
line,線、列
lion,ライオン
listen,聞く、耳を傾ける
little,小さい
live,住む
local,地元の
locally,その地方で、地元で
London,ロンドン
lonely,さみしい
long,長い
look,..を見る
look at,..を見る
look forward to,..を楽しみに待つ
lost,lose の過去形
lost,道に迷った
lot,たくさん
love,..を愛する、大好き
love,愛
lunch,昼食
made,make の過去形
main,主な、主要な
make,..を作る、成す
make,..を・・にする
many,たくさんの
map,地図
March,3月
market,市場
may,..かもしれない
maybe,たぶん、もしかすると
me,私を
mean,..を意味する、・・を意図する
meeting,集会、会議
memory,記憶
men,man の複数形
midnight,真夜中
minute,分
miss,..を逃す、しそこなう
mix,..を混ぜる
mom,お母さん
moment,瞬間
just a moment,ちょっと待って
Monday,月曜日
money,お金
month,月
morning,朝
mother,母親
mountain,山
movie,映画
Mr.,..さん
Ms.,..さん
much,たくさんの
Mt.,山
museum,博物館
music,音楽
my,私の
name,名前
national,国の、国家の
nature,自然
near,..の近くに
need,..を必要とする
new,新しい
New Year's Day,元日
New Zealand,ニュージーランド
next,次の、となりの
nice,よい、やさしい
nice to meet you,はじめまして
night,夜
nine,9
nineteen,19(の)
ninety,90(の)
ninth,9番目の
no,いいえ
not,..ではない
nothing,何も
November,11月
now,今
number,数、数字
nurse,看護師
O'clock,..時
October,10月
of,..の
off,..を離れて
often,しばしば、よく
oh,おや、ああ、おやまあ
old,古い、年をとった
omelet,オムレツ
on,..の上に
on,（位置）・・の上に
one,1 1の
only,..だけの
open,..を開ける
open,開いている
orange,オレンジ色の
original,オリジナルの
other,ほかの
our,私たちの
out,外に、外出して
outside,外で
outside,・・の外に
over,..を越えて
over there,向こうでは、向こうで
painting,絵を描くこと
pardon,許す
parent,親
park,公園
part,部分
people,人々
perform,演じる
period,期間、時代
photo,写真
pick up,..を拾う
picnic,ピクニック、遠足
picture,絵、絵画、写真
pink,ピンク色の
place,場所
plan,計画
play,遊ぶ
player,選手
please,どうぞ
pleasure,楽しみ、喜び
police,警察
poor,貧しい、かわいそうな
popular,人気のある
post,投稿
poster,ポスター
post office,郵便局
pot,つぼ
practice,練習
prepare,準備する
present,プレゼント
presentation,発表
probably,たぶん、おそらく
problem,問題
put,..を置く
put on,..を着る
queen,女王
question,質問
quickly,速く
quiet,静かな
rabbit,ウサギ
racket,ラケット
rain,雨
read,..を読む
really,本当に
reason,理由
red,赤い
relax,リラックス
remember,..を覚えている
rest,休む
restaurant,レストラン
rich,金持ちの
right,正しい
right,正しく
river,川
role,役割
roll,転がる
room,部屋
round,丸い、球形の
rule,規則
run,走る
runner,走者
said,say の過去形
salad,サラダ
Saturday,土曜日
sauce,ソース
say,..と言う
school,学校
sea,海
season,季節
second,2. 2番目の
second,秒
see,..を見る、見る、わかる
sell,..を売る
September,9月
set up,..を建てる
seven,7 7の
seventh,7番目の
seventy,70(の)
shaved ice,かき氷
sheep,羊
ship,船
short,短い
show,..を見せる
show,ショー
shower,シャワー
sick,病気の
sing,..を歌う
singer,歌手
sister,姉妹
six,6 6の
sixth,6番目の
sixteen,16(の)
sixty,60(の)
small,小さい
smile,ほほえむ、微笑する
smith,スミス(姓)
snack,軽食
snow,雪
soccer,サッカー
so,そのように
soft,やわらかい
someplace,どこかに
something,何か
sometimes,ときどき
son,息子
song,歌
sound,聞こえる
soup,スープ
speak,話す
special,特別の
spend,..を費やす
spoon,スプーン
sport,スポーツ
spot,場所
spring,春
stage,舞台
stand,立っている
starter,スターター
stay,とどまる
still,まだ
stock,株
stomachache,腹痛
stone,石
street,通り
student,学生
study,..を学ぶ
subject,科目
subway,地下鉄
suddenly,突然
summer,夏
surprise,驚き、驚くこと
symbol,記号、標章
take,・・を取る
take,行う、催す
teacher,先生、教師
team,チーム、組
tell,・・に話す、教える
ten,10
tennis,テニス
tenth,10番目
thank,・・に感謝する
thank,感謝
that,あれ、それ
that,・・ということ
the,その、これ
their,彼らの、彼女らの
them,彼らを、彼女らを
then,その時、それから
there,そこに、そこで
there is/are,..がある
these,これら
they,彼らは、彼女らは
thin,薄い、細い
third,3番目
thirst,喉の渇き
thirteen,13
thirtieth,30番目の
thirty,30
this,これ
those,あれら、それら
thought,think の過去形
three,3
time,時間、時
time,回数
tired,疲れた
today,今日
told,tell の過去形
tomorrow,明日
too,あまりに、・・もまた
took,take の過去形
touch,・・に触れる
towel,タオル
town,町
traditional,伝統的な
traffic light,信号
trail,通ってきた道、小道
train,列車、電車
travel,旅をする
tree,木、樹木
trip,旅、旅行
try,やってみる、努力する
try to,..しようと試みる、努力する
Tuesday,火曜日
turn,曲がる、向きを変える
turn,順番
TV,テレビ
twelve,12
twentieth,20番目の
twenty,20
umbrella,傘
under,・・の下に
understand,・・を理解する
up,上に、上へ
us,私たちを
use,・・を利用する、消費する
useful,役に立つ、有用な
vacation,休暇、休み
vegetable,野菜
very,とても
video,ビデオ、動画
village,村、集落
visit,・・を訪れる
visit,訪問
voice,声
volunteer,ボランティア
walk,歩く
wait,待つ
want,・・がほしい
wash,・・を洗う
water,水
water,水撒きをする
way,方法、道
we,私たちは
Wednesday,水曜日
weekend,週末
welcome,・・を歓迎する
well,上手に
well,元気で
went,go の過去形
were,be の過去形
Westminster,ウェストミンスター
what,何
what,何の
what,何
when,・・するとき
when,いつ、どんなときに
where,どこで、どこへ
where,・・するところ
whether,・・かどうか
white,白い
who,だれ
whole,すべての、全体の
why,なぜ、どうして
will,・・だろう
win,・・に勝つ
window,窓
winter,冬
wish,・・を願う
with,・・と一緒に
without,・・なしに
woman,女性
wonderful,すばらしい
word,単語
work,働く
work,仕事、作業
world,世界
worry,心配する
wow,うわあ、わあ
write,..を書く
wrong,間違った
year,年
yes,うん、そう
yesterday,昨日
yogurt,ヨーグルト
you,あなた
your,あなたの
yourself,あなた自身を
zero,ゼロ
zoo,動物園
aren't,are not の短縮形
can't,can not の短縮形
didn't,did not の短縮形
don't,do not の短縮形
doesn't,does not の短縮形
he's,he is の短縮形
it's,it is の短縮形
I'd,I would の短縮形
I'm,I am の短縮形
isn't,is not の短縮形
let's,let us の短縮形
she's,she is の短縮形
that's,that is の短縮形
there's,there is の短縮形
they're,they are の短縮形
wasn't,was not の短縮形
we're,we are の短縮形
we've,we have の短縮形
what's,what is の短縮形
where's,where is の短縮形
who's,who is の短縮形
you're,you are の短縮形`;

        try {
            wordList = wordData.split('\n').map(line => {
                const parts = line.split(',');
                const word = parts[0];
                const meaning = parts.slice(1).join(',');
                return { word, meaning };
            }).filter(item => item.word && item.meaning && item.word.trim() !== '');

            if (wordList.length < 10) {
                 messageArea.textContent = 'エラー: 単語データが10個未満です';
                 startButton.disabled = true;
                 return;
            }

            startButton.disabled = false;
            startButton.textContent = 'ゲーム開始';
            wordDisplay.textContent = '英単語ゲーム';
            messageArea.textContent = '準備完了！';
        } catch (error) {
            console.error('単語データの処理に失敗しました:', error);
            wordDisplay.textContent = 'エラー';
            messageArea.textContent = '単語データを処理できません。';
            startButton.disabled = true;
        }
    }

    // --- ゲームロジック ---
    function startGame() {
        stage1Time = 0;
        resultImage.style.display = 'none';
        startButton.style.display = 'none';
        optionsContainer.style.display = 'grid';
        startMode1();
    }

    function startMode1() {
        gameMode = 'en-to-jp';
        gameModeDisplay.textContent = 'ステージ1: 英単語 → 日本語';
        
        const shuffled = [...wordList].sort(() => 0.5 - Math.random());
        questions = shuffled.slice(0, TOTAL_QUESTIONS_PER_STAGE);

        resetStage();
        nextQuestion();
    }

    function startMode2() {
        gameMode = 'jp-to-en';
        gameModeDisplay.textContent = 'ステージ2: 日本語 → 英単語';
        
        questions = questions.sort(() => 0.5 - Math.random());

        resetStage();
        wordDisplay.style.fontSize = '2em';
        nextQuestion();
    }
    
    function resetStage() {
        correctAnswers = 0;
        currentQuestionIndex = 0;
        clearInterval(timerInterval);
        timerInterval = null;
        startTime = null;
        
        messageArea.textContent = '';
        messageArea.className = '';
        questionCounter.textContent = '1';
        timerDisplay.textContent = '0.0';
        wordDisplay.style.fontSize = '3em';
    }

    function nextQuestion() {
        messageArea.textContent = '';
        messageArea.className = '';

        const question = questions[currentQuestionIndex];
        let displayItem, correctAnswer, choicePool;

        if (gameMode === 'en-to-jp') {
            displayItem = question.word;
            correctAnswer = question.meaning;
            choicePool = wordList.map(item => item.meaning);
        } else { // jp-to-en
            displayItem = question.meaning;
            correctAnswer = question.word;
            choicePool = wordList.map(item => item.word);
        }

        wordDisplay.textContent = displayItem;
        
        let options = [correctAnswer];
        const wrongChoices = choicePool
            .filter(choice => choice !== correctAnswer)
            .sort(() => 0.5 - Math.random())
            .slice(0, 9);
        
        options.push(...wrongChoices);
        options.sort(() => 0.5 - Math.random());

        optionsContainer.innerHTML = '';
        options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('option-btn');
            button.addEventListener('click', () => checkAnswer(option === correctAnswer, button));
            optionsContainer.appendChild(button);
        });
    }

    function checkAnswer(isCorrect, clickedButton) {
        disableOptions();

        if (isCorrect) {
            messageArea.textContent = '正解！';
            messageArea.className = 'correct';
            
            if (correctAnswers === 0) {
                startTime = Date.now();
                timerInterval = setInterval(updateTimer, 100);
            }
            correctAnswers++;
            
            if (correctAnswers >= TOTAL_QUESTIONS_PER_STAGE) {
                setTimeout(endStage, 500);
            } else {
                currentQuestionIndex++;
                questionCounter.textContent = currentQuestionIndex + 1;
                setTimeout(nextQuestion, 500);
            }

        } else {
            messageArea.textContent = '残念！';
            messageArea.className = 'incorrect';
            clickedButton.style.backgroundColor = '#ffdddd';

            setTimeout(() => {
                messageArea.textContent = '';
                messageArea.className = '';
                clickedButton.style.backgroundColor = '';
                enableOptions();
            }, 1000);
        }
    }

    function endStage() {
        clearInterval(timerInterval);
        const elapsedTime = ((Date.now() - startTime) / 1000).toFixed(1);
        
        if (gameMode === 'en-to-jp') {
            stage1Time = elapsedTime;
            wordDisplay.style.fontSize = '1.5em';
            wordDisplay.textContent = 'ステージ1 クリア！';
            messageArea.className = 'correct';
            messageArea.textContent = `タイム: ${stage1Time}秒。 3秒後にステージ2が始まります。`;
            optionsContainer.innerHTML = '';
            setTimeout(startMode2, 3000);
        } else { // jp-to-en
            const totalTime = (parseFloat(stage1Time) + parseFloat(elapsedTime)).toFixed(1);
            wordDisplay.style.fontSize = '1.5em';
            wordDisplay.textContent = '全ステージクリア！';
            messageArea.className = 'correct';
            messageArea.textContent = `ステージ2: ${elapsedTime}秒 / 合計: ${totalTime}秒`;
            optionsContainer.innerHTML = '';
            gameModeDisplay.textContent = 'Complete!';
            
            const randomImageIndex = Math.floor(Math.random() * 7) + 1;
            resultImage.src = `fig_${randomImageIndex}.png`;
            resultImage.style.display = 'block';

            startButton.textContent = 'もう一度プレイ';
            startButton.style.display = 'block';
        }
    }
    
    function updateTimer() {
        if (!startTime) return;
        const elapsedTime = ((Date.now() - startTime) / 1000).toFixed(1);
        timerDisplay.textContent = elapsedTime;
    }

    function disableOptions() {
        document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
    }

    function enableOptions() {
        document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = false);
    }

    // --- 初期化 ---
    startButton.addEventListener('click', startGame);
    loadWords();
});