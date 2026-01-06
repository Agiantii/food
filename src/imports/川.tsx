import imgImage9 from "figma:asset/2defe8063ec0bbd226dae2fdc6c106b02d9dbecb.png";
import imgImage10 from "figma:asset/c0a6632df21d40091cb0bda36f0dd1a9cd334cdd.png";
import imgImage11 from "figma:asset/f4e6560bd4ab48827f39ee39bfa04a4784c54fcb.png";
import imgImage12 from "figma:asset/41651e6a233993c6e4487469253a73d629b36ed1.png";
import imgImage13 from "figma:asset/1e38cb014e7f8a5ae66b09b7894208999f97b127.png";

function Frame1() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative w-full">
          <div className="flex flex-col font-['FangSong:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e5a22] text-[100px] text-nowrap">
            <p className="leading-[normal]">食为天@2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#ff774e] content-stretch flex flex-col items-start left-0 overflow-clip px-[675px] py-[88px] top-[4559px] w-[1920px]" data-name="footer">
      <Frame1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex font-['FangSong:Regular',sans-serif] gap-[9.744px] items-center justify-center leading-[0] left-[1187px] not-italic text-[#7d3a3a] text-[48.718px] top-[77px] w-[581.054px]">
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">首页</p>
      </div>
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">川菜</p>
      </div>
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">鲁菜</p>
      </div>
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">粤菜</p>
      </div>
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">淮扬菜</p>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute bg-[#ff774e] inset-0 overflow-clip" data-name="nav">
      <Frame />
      <div className="absolute h-[149px] left-[72px] rounded-[90px] top-[10px] w-[174px]" data-name="image 9">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[90px] size-full" src={imgImage9} />
      </div>
    </div>
  );
}

function Nav1() {
  return (
    <div className="absolute h-[170px] left-0 top-0 w-[1920px]" data-name="nav">
      <Nav />
    </div>
  );
}

function ChuanHeroCard() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-center left-[183px] top-[197px] w-[1617px]" data-name="chuan-hero-card">
      <div className="aspect-[3467/2000] relative rounded-[156px] shrink-0 w-full" data-name="image 9">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[156px] size-full" src={imgImage10} />
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] h-[152.372px] justify-center leading-[0] not-italic relative shrink-0 text-[101.014px] text-black text-center w-full">
        <p className="leading-[normal]">“食在中国，味在四川”</p>
      </div>
    </div>
  );
}

function ChuanCardLeft() {
  return (
    <div className="content-stretch flex gap-[464px] items-center relative shrink-0 w-full" data-name="chuan-card-left">
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ed5126] text-[114.968px] text-center w-[184.701px]">
        <p className="leading-[normal]">上河帮菜</p>
      </div>
      <div className="h-[629px] relative rounded-[179.283px] shrink-0 w-[908px]" data-name="image 10">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[179.283px] size-full" src={imgImage11} />
      </div>
    </div>
  );
}

function ChuanCardRight() {
  return (
    <div className="content-stretch flex gap-[464px] items-center relative shrink-0 w-full" data-name="chuan-card-right">
      <div className="h-[563px] relative rounded-[160.946px] shrink-0 w-[813px]" data-name="image 10">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[160.946px] size-full" src={imgImage12} />
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ed5126] text-[103.209px] text-center w-[165.81px]">
        <p className="leading-[normal]">自贡盐帮菜</p>
      </div>
    </div>
  );
}

function ChuanCardLeft1() {
  return (
    <div className="content-stretch flex gap-[464px] items-center relative shrink-0 w-full" data-name="chuan-card-left">
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ed5126] text-[114.968px] text-center w-[184.701px]">
        <p className="leading-[normal]">下河帮菜</p>
      </div>
      <div className="h-[629px] relative rounded-[179.283px] shrink-0 w-[908px]" data-name="image 10">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[179.283px] size-full" src={imgImage13} />
      </div>
    </div>
  );
}

function ChuamMainCards() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[171px] items-start left-[72px] top-[1517px] w-[1728px]" data-name="chuam-main-cards">
      <ChuanCardLeft />
      <ChuanCardRight />
      <ChuanCardLeft1 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#ff9066] relative size-full" data-name="川">
      <Footer />
      <Nav1 />
      <ChuanHeroCard />
      <ChuamMainCards />
    </div>
  );
}