import imgImage9 from "figma:asset/2defe8063ec0bbd226dae2fdc6c106b02d9dbecb.png";
import imgImage13 from "figma:asset/04d9e5913fee9fab310a7f206522a8d339989bba.png";
import imgImage15 from "figma:asset/ad778017e7a969d1eaa4e7cc04db2136186cffe4.png";
import imgImage16 from "figma:asset/36e1442ca12b19e5277cc3911a8b9a5e0507978d.png";
import imgImage17 from "figma:asset/e55b710e2d18e4f9a4fb375d975fe0db54dbdda1.png";
import { imgImage12, imgImage14 } from "./svg-9q04i";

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

function MaskGroup() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Mask group">
      <div className="[grid-area:1_/_1] flex h-[524.07px] items-center justify-center ml-[1.07px] mt-[-91px] relative w-[739.863px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[524.07px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.07px_91px] mask-size-[740.608px_436.739px] relative w-[739.863px]" data-name="image 12" style={{ maskImage: `url('${imgImage12}')` }}>
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage13} />
          </div>
        </div>
      </div>
    </div>
  );
}

function LuCard() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20.111px] items-center left-[-44px] top-[2457px] w-[960px]" data-name="lu-card1">
      <MaskGroup />
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#ed5126] text-[52.303px] text-center w-[min-content]">
        <p className="leading-[normal]">潮州菜</p>
      </div>
      <div className="h-0 relative shrink-0 w-[297.64px]">
        <div className="absolute inset-[-4.02px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 297.64 4.02216">
            <line id="Line 3" stroke="var(--stroke-0, white)" strokeWidth="4.02216" x2="297.64" y1="2.01108" y2="2.01108" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[37.313px] text-black text-center w-[808px]">
        <p className="leading-[normal]">潮州菜食材讲究、选料广博、做工精细、中西结合、质鲜味美、注重养生，着意追求色香味俱全，有中国最高端菜系之称</p>
      </div>
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative" data-name="Mask group">
      <div className="[grid-area:1_/_1] h-[524.07px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.325px_91px] mask-size-[740.608px_436.739px] ml-[1.07px] mt-[-91px] relative w-[739.863px]" data-name="image 12" style={{ maskImage: `url('${imgImage14}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage15} />
      </div>
    </div>
  );
}

function LuCard1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20.111px] items-center left-[840px] top-[1704px] w-[960px]" data-name="lu-card1">
      <div className="flex items-center justify-center leading-[0] relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <MaskGroup1 />
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#ed5126] text-[52.303px] text-center w-[min-content]">
        <p className="leading-[normal]">广州菜</p>
      </div>
      <div className="h-0 relative shrink-0 w-[297.64px]">
        <div className="absolute inset-[-4.02px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 297.64 4.02216">
            <line id="Line 3" stroke="var(--stroke-0, white)" strokeWidth="4.02216" x2="297.64" y1="2.01108" y2="2.01108" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[37.313px] text-black text-center w-[min-content]">
        <p className="leading-[normal]">广州菜又称广府菜（即广州府菜），是粤菜的代表，源自中原，取百家之长，烹调技艺多样善变</p>
      </div>
    </div>
  );
}

function MaskGroup2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative" data-name="Mask group">
      <div className="[grid-area:1_/_1] h-[524.07px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.325px_91px] mask-size-[740.608px_436.739px] ml-[1.07px] mt-[-91px] relative w-[739.863px]" data-name="image 12" style={{ maskImage: `url('${imgImage14}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage16} />
      </div>
    </div>
  );
}

function LuCard2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20.111px] items-center left-[840px] top-[3313px] w-[960px]" data-name="lu-card1">
      <div className="flex items-center justify-center leading-[0] relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <MaskGroup2 />
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#ed5126] text-[52.303px] text-center w-[min-content]">
        <p className="leading-[normal]">客家菜</p>
      </div>
      <div className="h-0 relative shrink-0 w-[297.64px]">
        <div className="absolute inset-[-4.02px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 297.64 4.02216">
            <line id="Line 3" stroke="var(--stroke-0, white)" strokeWidth="4.02216" x2="297.64" y1="2.01108" y2="2.01108" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[37.313px] text-black text-center w-[min-content]">
        <p className="leading-[normal]">客家菜，如同客家语一样古老，是中华汉族饮食文化重要组成部分，是中原汉人迁徙南方定居下来后创造出一种新的饮食文化。客家菜可分为“山系”“水系”“散客菜”。</p>
      </div>
    </div>
  );
}

function LuCards() {
  return (
    <div className="absolute contents left-[-44px] top-[1704px]" data-name="lu-cards">
      <LuCard />
      <LuCard1 />
      <LuCard2 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#ffa97e] relative size-full" data-name="粤">
      <Footer />
      <Nav1 />
      <div className="absolute flex flex-col font-['STXingkai:Regular',sans-serif] h-[158px] justify-center leading-[0] left-[958px] not-italic text-[48px] text-black text-center top-[292px] translate-x-[-50%] translate-y-[-50%] w-[1210px]">
        <p className="leading-[normal]">粤菜源自中原，取百家之长，“五滋”“六味”。</p>
      </div>
      <div className="absolute h-[972px] left-[209px] rounded-[296px] top-[371px] w-[1515px]" data-name="image 13">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[296px] size-full" src={imgImage17} />
      </div>
      <LuCards />
    </div>
  );
}