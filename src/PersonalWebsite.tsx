import React from 'react';
import './PersonalWebsite.css';

// Experience assets
import ustcBadge from './assets/ustc_badge.png';
import stanfordBadge from './assets/stanford_badge.png';
import nusBadge from './assets/nus_badge.png';
import mitBadge from './assets/MIT_badge.png';
import ucsdBadge from './assets/ucsd_badge.png';
import amazonLogo from './assets/Amazon-Logo.png';
import ibmLogo from './assets/ibm_logo.png';
import lettaLogo from './assets/letta_logo.png';
import anuttaconLogo from './assets/anuttacon_logo.svg';
import xaiLogo from './assets/XAI_Logo.svg.png';

// Personal assets
import myPicture from './assets/about5.jpg';

interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  link: string;
  profileAuthorIndex?: number;
  selectedRank?: number;
  track?: string;
  project?: string;
  github?: string;
  dataset?: string;
  model?: string;
  extension?: Publication;
}

interface WorkExperience {
  company: string;
  role: string;
  duration: string;
  mentor?: string;
  mentorUrl?: string;
  topic: string;
  logo?: string;
}

interface ResearchExperience {
  lab: string;
  university: string;
  duration: string;
  advisor: string;
  advisorUrl: string;
  topic: string;
  badge: string;
}

interface Education {
  university: string;
  duration: string;
  degree: string;
  badge: string;
}

function PublicationAuthors({ authors, profileAuthorIndex }: Publication) {
  const names = authors.split(', ');
  const isYuWang = (name: string) => name === 'Yu Wang' || name === 'Yu Wang*';
  // If names coincide, only highlight an explicitly identified author.
  const profileIndex = profileAuthorIndex ?? (names.filter(isYuWang).length === 1 ? names.findIndex(isYuWang) : -1);

  return (
    <div className="publication-authors-compact">
      {names.map((name, index) => (
        <React.Fragment key={index}>
          {index > 0 && ', '}
          <span className={index === profileIndex && isYuWang(name) ? 'primary-author' : 'co-author'}>
            {name}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

function PublicationLinks({ project, github, dataset, model }: Publication) {
  const resources = [
    { url: project, label: 'Project homepage', badge: 'badge/Project-Homepage-blue' },
    { url: github, label: 'GitHub', badge: `github/stars/${github?.replace('https://github.com/', '')}.svg` },
    { url: dataset, label: 'Hugging Face dataset', badge: 'badge/🤗-Dataset-yellow' },
    { url: model, label: 'Hugging Face model', badge: 'badge/🤗-Model-orange' },
  ];

  return (
    <>
      {resources.map(({ url, label, badge }) => url && (
        <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="publication-resource">
          <img src={`https://img.shields.io/${badge}`} alt={label} />
        </a>
      ))}
    </>
  );
}

function PublicationList({ papers }: { papers: Publication[] }) {
  return (
    <div className="publications-list-compact">
      <p className="contribution-note">* Equal contribution</p>
      {papers.map((pub, index) => (
        <div key={pub.link} className="publication-item-compact">
          <div className="publication-header">
            <span className="publication-number">[{index + 1}]</span>
            <span className="publication-title-compact">
              <a href={pub.link} target="_blank" rel="noopener noreferrer" className="publication-link">
                {pub.title}
              </a>
              <PublicationLinks {...pub} />
            </span>
            <span className="publication-venue-year">
              {pub.venue} {pub.year}
              {pub.track && <span className="publication-track">{pub.track}</span>}
            </span>
          </div>
          <PublicationAuthors {...pub} />
          {pub.extension && (
            <div className="publication-extension">
              Extended work · <a href={pub.extension.link} target="_blank" rel="noopener noreferrer" className="mentor-link">
                {pub.extension.title}
              </a> ({pub.extension.venue} {pub.extension.year})
              <PublicationAuthors {...pub.extension} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const PersonalWebsite: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const workExperiences: WorkExperience[] = [
    {
      company: 'Infinity Valley',
      role: 'Chief Scientist',
      duration: 'Mar 2026 – Present',
      topic: 'AI companions, long-term agent memory, LLM post-training, and agent evaluation'
    },
    {
      company: 'xAI',
      role: 'Member of Technical Staff',
      duration: 'Nov 2025 – Mar 2026',
      topic: 'Memory systems for Grok',
      logo: xaiLogo
    },
    {
      company: 'Anuttacon',
      role: 'Research Scientist Intern',
      duration: 'Jun 2025 – Oct 2025',
      mentor: 'Xiaojian Wu',
      mentorUrl: 'https://scholar.google.com/citations?user=LEEoZ0oAAAAJ&hl=en',
      topic: 'Reinforcement Learning for Memory Agents',
      logo: anuttaconLogo
    },
    {
      company: 'Letta',
      role: 'Research Scientist Intern',
      duration: 'Jan 2025 – Jun 2025',
      topic: 'Memory Agents',
      logo: lettaLogo
    },
    {
      company: 'MIT-IBM Watson AI Lab',
      role: 'Research Scientist Intern',
      duration: 'Jun 2024 – Sep 2024',
      mentor: 'Zexue He',
      mentorUrl: 'https://zexuehe.github.io/',
      topic: 'Memory Large Language Model',
      logo: ibmLogo
    },
    {
      company: 'Amazon',
      role: 'Applied Scientist Intern',
      duration: 'Jun 2023 – Dec 2023',
      mentor: 'Yifan Gao',
      mentorUrl: 'https://yifan-gao.github.io/',
      topic: 'Memory Large Language Model',
      logo: amazonLogo
    }
  ];

  const researchExperiences: ResearchExperience[] = [
    {
      lab: 'McAuley Lab',
      university: 'University of California, San Diego',
      duration: 'Apr 2022 – Sep 2022',
      advisor: 'Prof. Julian McAuley',
      advisorUrl: 'https://cseweb.ucsd.edu/~jmcauley/',
      topic: 'Fashion Explanation',
      badge: ucsdBadge
    },
    {
      lab: 'CSAIL',
      university: 'Massachusetts Institute of Technology',
      duration: 'Apr 2021 – Jan 2022',
      advisor: 'Prof. Samuel Madden',
      advisorUrl: 'https://db.csail.mit.edu/madden/',
      topic: 'Outlier Detection',
      badge: mitBadge
    },
    {
      lab: 'NExT++',
      university: 'National University of Singapore',
      duration: 'Aug 2021 – Nov 2021',
      advisor: 'Prof. Tat-Seng Chua',
      advisorUrl: 'https://www.chuatatseng.com/',
      topic: 'Causal Discovery',
      badge: nusBadge
    },
    {
      lab: 'SAIL',
      university: 'Stanford University',
      duration: 'Mar 2021 – Oct 2021',
      advisor: 'Dr. Huaxiu Yao',
      advisorUrl: 'https://www.huaxiuyao.io/',
      topic: 'Meta-Learning, Domain Shifts',
      badge: stanfordBadge
    },
    {
      lab: 'LDS',
      university: 'University of Science and Technology of China',
      duration: 'Aug 2020 – Apr 2021',
      advisor: 'Prof. Xiangnan He',
      advisorUrl: 'http://staff.ustc.edu.cn/~hexn/',
      topic: 'Denoising Recommendation Systems',
      badge: ustcBadge
    }
  ];

  const educationExperiences: Education[] = [
    {
      university: 'University of California, San Diego',
      duration: 'Sep 2022 – Dec 2025',
      degree: 'Ph.D. in Computer Science (Computer Engineering)',
      badge: ucsdBadge
    },
    {
      university: 'University of Science and Technology of China',
      duration: 'Sep 2018 – Jul 2022',
      degree: 'B.S. in Data Science and Big Data Technology, School of the Gifted Young',
      badge: ustcBadge
    }
  ];

  const allPublications: Publication[] = [
    {
      title: "MIRIX-2.0: Multi-Agent Memory System",
      authors: "Wei-Chieh Huang*, Weizhi Zhang*, Jiayan Nan*, Peng Xia*, Yu Wang*",
      venue: "arXiv preprint",
      year: 2026,
      link: "https://arxiv.org/abs/2611.12068",
      github: "https://github.com/Mirix-AI/MIRIX",
      selectedRank: 1
    },
    {
      title: "JARVIS-Bench: Benchmarking Personal Intelligence Agents on Long-Horizon Real-User Daily Traces",
      authors: "Weizhi Zhang*, Wei-Chieh Huang*, Yueqing Liang*, Liwei Jiang, Zhengxiang Wang, Liangwei Yang, Zechen Li, Yuchen Wu, Haozhen Zhang, Yu Wang, Yuanchen Bei, Yue Zhou, Siqi Zhu, Henry Peng Zou, Jiahong Liu, Xinni Zhang, Paul Martin, Joseph Marvin Imperial, Yuyang Luo, Xiongxiao Xu, Baixiang Huang, Shanglin Wu, Lucas Resck, Yibo Wang, Yuqing Liu, Langzhou He, Chengze Li, Yuxin Tian, Kening Zheng, Enze Ma, Boi Huynh, Zheng Hui, Rui Yang, Tao Feng, Jie Yang, Shanghao Li, Haoran Wang, Wooseong Yang, Hanrong Zhang, Huanhuan Ma, Daye Yoon, Yaozu Wu, Shikan Lian, Xiaoqian Ruan, Fangxin Wang, Hyeonjeong Park, Hins Hu, Wenzhe Fan, Chen Wang, Yifan Wang, Jintao Huang, Yijun Wang, Haixin Wang, Yating Wu, Cheng Qian, Yifan Gu, Dongyuan Li, Song Wang, Aylin Caliskan, Jindong Wang, Xiao Luo, Yankai Chen, Kai Shu, Xue Liu, Yuexing Hao, Xiaomin Li, Philip S. Yu",
      venue: "NeurIPS",
      year: 2026,
      track: "Evaluations & Datasets",
      link: "https://arxiv.org/abs/2611.40844",
      project: "https://agentmemoryworld.github.io/jarvis-bench/",
      github: "https://github.com/AgentMemoryWorld/JARVIS-Bench",
      dataset: "https://huggingface.co/datasets/WZDavid/JARVIS-Bench"
    },
    {
      title: "Auto-Dreamer: Learning Offline Memory Consolidation for Language Agents",
      authors: "Chongrui Ye*, Yuxiang Liu*, Yu Wang, Haofei Yu, Yining Zhao, Ge Liu, Julian McAuley, Jiaxuan You",
      venue: "NeurIPS",
      year: 2026,
      link: "https://arxiv.org/abs/2605.20616",
      selectedRank: 2
    },
    {
      title: "CocoaBench: Evaluating Unified Digital Agents in the Wild",
      authors: "Shibo Hao*, Zhining Zhang*, Zhiqi Liang*, Tianyang Liu*, Yuheng Zha, Qiyue Gao, Jixuan Chen, Zilong Wang, Zhoujun Cheng, Haoxiang Zhang, Junli Wang, Hexi Jin, Boyuan Zheng, Kun Zhou, Yu Wang, Feng Yao, Licheng Liu, Yijiang Li, Zhifei Li, Zhengtao Han, Pracha Promthaw, Tommaso Cerruti, Xiaohan Fu, Ziqiao Ma, Jingbo Shang, Lianhui Qin, Julian McAuley, Eric P. Xing, Zhengzhong Liu, Rupesh Kumar Srivastava, Zhiting Hu",
      venue: "COLM",
      year: 2026,
      link: "https://doi.org/10.52202/087202-0275",
      project: "https://cocoabench.github.io/",
      github: "https://github.com/cocoabench/cocoa-agent"
    },
    {
      title: "Benchmarking Agent Memory in Interdependent Multi-Session Agentic Tasks",
      authors: "Zexue He*, Yu Wang*, Churan Zhi*, Yuanzhe Hu, Tzu-Ping Chen, Lang Yin, Ze Chen, Tong Arthur Wu, Siru Ouyang, Zihan Wang, Jiaxin Pei, Julian McAuley, Yejin Choi, Alex Pentland",
      venue: "ICML",
      year: 2026,
      link: "https://proceedings.mlr.press/v306/he26am.html",
      project: "https://memoryarena.github.io/",
      selectedRank: 3
    },
    {
      title: "SkillRL: Evolving Agents via Recursive Skill-Augmented Reinforcement Learning",
      authors: "Peng Xia*, Jianwen Chen*, Hanyang Wang*, Jiaqi Liu, Kaide Zeng, Yu Wang, Siwei Han, Yiyang Zhou, Xujiang Zhao, Haifeng Chen, Zeyu Zheng, Cihang Xie, Huaxiu Yao",
      venue: "NeurIPS",
      year: 2026,
      link: "https://arxiv.org/abs/2602.08234",
      github: "https://github.com/aiming-lab/SkillRL"
    },
    {
      title: "A Survey of Agent Memory in the Second Half: Towards Self-Evolving and Long-Horizon Agents",
      authors: "Wei-Chieh Huang*, Weizhi Zhang*, Yueqing Liang*, Yuanchen Bei, Yankai Chen, Tao Feng, Xinyu Pan, Zhen Tan, Yu Wang, Tianxin Wei, Shanglin Wu, Ruiyao Xu, Liangwei Yang, Rui Yang, Wooseong Yang, Chin-Yuan Yeh, Hanrong Zhang, Haozhen Zhang, Siqi Zhu, Henry Peng Zou, Wanjia Zhao, Song Wang, Wujiang Xu, Zixuan Ke, Zheng Hui, Dawei Li, Yaozu Wu, Langzhou He, Chen Wang, Xiongxiao Xu, Baixiang Huang, Juntao Tan, Shelby Heinecke, Huan Wang, Caiming Xiong, Ahmed A. Metwally, Jun Yan, Chen-Yu Lee, Hanqing Zeng, Yinglong Xia, Xiaokai Wei, Ali Payani, Yu Wang, Haitong Ma, Wenya Wang, Chenguang Wang, Yu Zhang, Xin Eric Wang, Yongfeng Zhang, Jiaxuan You, Hanghang Tong, Xiao Luo, Xue Liu, Yizhou Sun, Wei Wang, Julian McAuley, James Zou, Jiawei Han, Philip S. Yu, Kai Shu",
      profileAuthorIndex: 8, // UCSD, immediately after Zhen Tan. The second Yu Wang is at Capital One.
      venue: "TMLR",
      year: 2026,
      link: "https://arxiv.org/abs/2602.06052",
      github: "https://github.com/AgentMemoryWorld/Awesome-Agent-Memory"
    },
    {
      title: "Agentic Reasoning for Large Language Models",
      authors: "Tianxin Wei*, Ting-Wei Li*, Zhining Liu*, Xuying Ning, Ze Yang, Jiaru Zou, Zhichen Zeng, Ruizhong Qiu, Xiao Lin, Dongqi Fu, Zihao Li, Mengting Ai, Duo Zhou, Wenxuan Bao, Yunzhe Li, Gaotang Li, Cheng Qian, Yu Wang, Xiangru Tang, Yin Xiao, Liri Fang, Hui Liu, Xianfeng Tang, Yuji Zhang, Chi Wang, Jiaxuan You, Heng Ji, Hanghang Tong, Jingrui He",
      venue: "arXiv preprint",
      year: 2026,
      link: "https://arxiv.org/pdf/2601.12538",
      github: "https://github.com/weitianxin/Awesome-Agentic-Reasoning"
    },
    {
      title: "Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions",
      authors: "Yuanzhe Hu*, Yu Wang*, Julian McAuley",
      venue: "ICLR",
      year: 2026,
      link: "https://arxiv.org/abs/2507.05257",
      github: "https://github.com/HUST-AI-HYZ/MemoryAgentBench",
      dataset: "https://huggingface.co/datasets/ai-hyz/MemoryAgentBench",
      selectedRank: 4
    },
    {
      title: "RM-R1: Reward Modeling as Reasoning",
      authors: "Xiusi Chen, Gaotang Li, Ziqi Wang, Bowen Jin, Cheng Qian, Yu Wang, Hongru Wang, Yu Zhang, Denghui Zhang, Tong Zhang, Hanghang Tong, Heng Ji",
      venue: "ICLR",
      year: 2026,
      link: "https://arxiv.org/abs/2505.02387",
      github: "https://github.com/RM-R1-UIUC/RM-R1"
    },
    {
      title: "Memory in the Age of AI Agents: A Survey",
      authors: "Yuyang Hu, Shichun Liu, Yanwei Yue, Guibin Zhang, Boyang Liu, Fangyi Zhu, Jiahang Lin, Honglin Guo, Shihan Dou, Zhiheng Xi, Senjie Jin, Jiejun Tan, Yanbin Yin, Jiongnan Liu, Zeyu Zhang, Zhongxiang Sun, Yutao Zhu, Hao Sun, Boci Peng, Zhenrong Cheng, Xuanbo Fan, Jiaxin Guo, Xinlei Yu, Zhenhong Zhou, Zewen Hu, Jiahao Huo, Junhao Wang, Yuwei Niu, Yu Wang, Zhenfei Yin, Xiaobin Hu, Yue Liao, Qiankun Li, Kun Wang, Wangchunshu Zhou, Yixin Liu, Dawei Cheng, Qi Zhang, Tao Gui, Shirui Pan, Yan Zhang, Philip Torr, Zhicheng Dou, Ji-Rong Wen, Xuanjing Huang, Yu-Gang Jiang, Shuicheng Yan",
      venue: "arXiv preprint",
      year: 2025,
      link: "https://arxiv.org/abs/2512.13564",
      github: "https://github.com/Shichun-Liu/Agent-Memory-Paper-List"
    },
    {
      title: "Mem-α: Learning Memory Construction via Reinforcement Learning",
      authors: "Yu Wang, Ryuichi Takanobu, Zhiqi Liang, Yuzhen Mao, Yuanzhe Hu, Julian McAuley, Xiaojian Wu",
      venue: "arXiv preprint",
      year: 2025,
      link: "https://arxiv.org/abs/2509.25911",
      github: "https://github.com/wangyu-ustc/Mem-alpha",
      selectedRank: 5
    },
    {
      title: "Reliable and Responsible Foundation Models",
      authors: "Xinyu Yang, Junlin Han, Rishi Bommasani, Jinqi Luo, Wenjie Qu, Wangchunshu Zhou, Adel Bibi, Xiyao Wang, Jaehong Yoon, Elias Stengel-Eskin, Shengbang Tong, Lingfeng Shen, Rafael Rafailov, Runjia Li, Zhaoyang Wang, Yiyang Zhou, Chenhang Cui, Yu Wang, Wenhao Zheng, Huichi Zhou, Jindong Gu, Zhaorun Chen, Peng Xia, Tony Lee, Thomas P Zollo, Vikash Sehwag, Jixuan Leng, Jiuhai Chen, Yuxin Wen, Huan Zhang, Zhun Deng, Linjun Zhang, Pavel Izmailov, Pang Wei Koh, Yulia Tsvetkov, Andrew Gordon Wilson, Jiaheng Zhang, James Zou, Cihang Xie, Hao Wang, Philip Torr, Julian McAuley, David Alvarez-Melis, Florian Tramèr, Kaidi Xu, Suman Jana, Chris Callison-Burch, Rene Vidal, Filippos Kokkinos, Mohit Bansal, Beidi Chen, Huaxiu Yao",
      venue: "TMLR",
      year: 2025,
      link: "https://openreview.net/pdf?id=nLJZh4M6S5"
    },
    {
      title: "MIRIX: Multi-Agent Memory System for LLM-Based Agents",
      authors: "Yu Wang, Xi Chen",
      venue: "arXiv preprint",
      year: 2025,
      link: "https://arxiv.org/abs/2507.07957",
      github: "https://github.com/Mirix-AI/MIRIX",
      selectedRank: 6
    },
    {
      title: "A comprehensive survey in llm (-agent) full stack safety: Data, training and deployment",
      authors: "Kun Wang, Guibin Zhang, Zhenhong Zhou, Jiahao Wu, Miao Yu, Shiqian Zhao, Chenlong Yin, Jinhu Fu, Yibo Yan, Hanjun Luo, Liang Lin, Zhihao Xu, Haolang Lu, Xinye Cao, Xinyun Zhou, Weifei Jin, Fanci Meng, Junyuan Mao, Yu Wang, Hao Wu, Minghe Wang, Fan Zhang, Junfeng Fang, Wenjie Qu, Yue Liu, Chengwei Liu, Yifan Zhang, Qiankun Li, Chongye Guo, Yalan Qin, Zhaoxin Fan, Yi Ding, Donghai Hong, Jiaming Ji, Yingxin Lai, Zitong Yu, Xinfeng Li, Yifan Jiang, Yanhui Li, Xinyu Deng, Junlin Wu, Dongxia Wang, Yihao Huang, Yufei Guo, Jen-tse Huang, Qiufeng Wang, Wenxuan Wang, Dongrui Liu, Yanwei Yue, Wenke Huang, Guancheng Wan, Heng Chang, Tianlin Li, Yi Yu, Chenghao Li, Jiawei Li, Lei Bai, Jie Zhang, Qing Guo, Jingyi Wang, Tianlong Chen, Joey Tianyi Zhou, Xiaojun Jia, Weisong Sun, Cong Wu, Jing Chen, Xuming Hu, Yiming Li, Xiao Wang, Ningyu Zhang, Luu Anh Tuan, Guowen Xu, Jiaheng Zhang, Tianwei Zhang, Xingjun Ma, Jindong Gu, Xiang Wang, Bo An, Jun Sun, Mohit Bansal, Shirui Pan, Lingjuan Lyu, Yuval Elovici, Bhavya Kailkhura, Yaodong Yang, Hongwei Li, Wenyuan Xu, Yizhou Sun, Wei Wang, Qing Li, Ke Tang, Yu-Gang Jiang, Felix Juefei-Xu, Hui Xiong, Xiaofeng Wang, Dacheng Tao, Philip S Yu, Qingsong Wen, Yang Liu",
      venue: "arXiv preprint",
      year: 2025,
      link: "https://arxiv.org/abs/2504.15585"
    },
    {
      title: "The recency and geographical origins of the bat viruses ancestral to SARS-CoV and SARS-CoV-2",
      authors: "Jonathan E. Pekar, Spyros Lytras, Mahan Ghafari, Andrew F. Magee, Edyth Parker, Yu Wang, Xiang Ji, Jennifer L. Havens, Aris Katzourakis, Tetyana I. Vasylyeva, Marc A. Suchard, Alice C. Hughes, Joseph Hughes, Andrew Rambaut, David L. Robertson, Simon Dellicour, Michael Worobey, Joel O. Wertheim, Philippe Lemey",
      venue: "Cell",
      year: 2025,
      link: "https://www.sciencedirect.com/science/article/pii/S0092867425003538"
    },
    {
      title: "Sleep-time Compute: Beyond Inference Scaling at Test-time",
      authors: "Kevin Lin, Charlie Snell, Yu Wang, Charles Packer, Sarah Wooders, Ion Stoica, Joseph E. Gonzalez",
      venue: "arXiv preprint",
      year: 2025,
      link: "https://arxiv.org/abs/2504.13171"
    },
    {
      title: "LaViC: Adapting Large Vision-Language Models to Visually-Aware Conversational Recommendation",
      authors: "Hyunsik Jeon, Satoshi Koide, Yu Wang, Zhankui He, Julian McAuley",
      venue: "KDD",
      year: 2025,
      link: "https://arxiv.org/abs/2503.23312"
    },
    {
      title: "Mitigating Visual Knowledge Forgetting in MLLM Instruction-tuning via Modality-decoupled Gradient Descent",
      authors: "Junda Wu, Yuxin Xiong, Xintong Li, Yu Xia, Ruoyu Wang, Yu Wang, Tong Yu, Sungchul Kim, Ryan A. Rossi, Lina Yao, Jingbo Shang, Julian McAuley",
      venue: "Findings of EMNLP",
      year: 2025,
      link: "https://arxiv.org/abs/2502.11740"
    },
    {
      title: "M+: Extending MemoryLLM with Scalable Long-Term Memory",
      authors: "Yu Wang, Dmitry Krotov, Yuanzhe Hu, Yifan Gao, Wangchunshu Zhou, Julian McAuley, Dan Gutfreund, Rogerio Feris, Zexue He",
      venue: "ICML",
      year: 2025,
      link: "https://arxiv.org/abs/2502.00592",
      github: "https://github.com/wangyu-ustc/MemoryLLM",
      model: "https://huggingface.co/YuWangX/mplus-8b",
      selectedRank: 7
    },
    {
      title: "Self-Updatable Large Language Models by Integrating Context into Model Parameters",
      authors: "Yu Wang*, Xinshuang Liu*, Xiusi Chen, Sean O'Brien, Junda Wu, Julian McAuley",
      venue: "ICLR",
      year: 2025,
      link: "https://arxiv.org/abs/2410.00487",
      selectedRank: 9
    },
    {
      title: "Large Scale Knowledge Washing",
      authors: "Yu Wang, Ruihan Wu, Zexue He, Xiusi Chen, Julian McAuley",
      venue: "ICLR",
      year: 2025,
      link: "https://arxiv.org/abs/2405.16720",
      selectedRank: 10
    },
    {
      title: "Transmission dynamics of the 2022 mpox epidemic in New York City",
      authors: "Jonathan E. Pekar, Yu Wang, Jade C. Wang, Yucai Shao, Faten Taki, Lisa A. Forgione, Helly Amin, Tyler Clabby, Kimberly Johnson, Lucia V. Torian, Sarah L. Braunstein, Preeti Pathela, Enoma Omoregie, Scott Hughes, Marc A. Suchard, Tetyana I. Vasylyeva, Philippe Lemey, Joel O. Wertheim",
      venue: "Nature Medicine",
      year: 2025,
      link: "https://www.nature.com/articles/s41591-025-03526-9"
    },
    {
      title: "Disentangling Likes and Dislikes in Personalized Generative Explainable Recommendation",
      authors: "Ryotaro Shimizu, Takashi Wada, Yu Wang, Johannes Kruse, Sean O'Brien, Sai HtaungKham, Linxin Song, Yuya Yoshikawa, Yuki Saito, Fugee Tsung, Masayuki Goto, Julian McAuley",
      venue: "WWW",
      year: 2025,
      link: "https://arxiv.org/abs/2410.13248"
    },
    {
      title: "Towards LifeSpan Cognitive Systems",
      authors: "Yu Wang*, Chi Han*, Tongtong Wu*, Xiaoxin He*, Wangchunshu Zhou, Nafis Sadeq, Xiusi Chen, Zexue He, Wei Wang, Gholamreza Haffari, Heng Ji, Julian McAuley",
      venue: "TMLR",
      year: 2025,
      link: "https://arxiv.org/abs/2409.13265",
      selectedRank: 11
    },
    {
      title: "CoMMIT: Coordinated Instruction Tuning for Multimodal Large Language Models",
      authors: "Junda Wu, Xintong Li, Tong Yu, Yu Wang, Xiang Chen, Jiuxiang Gu, Lina Yao, Jingbo Shang, Julian McAuley",
      venue: "EMNLP",
      year: 2025,
      link: "https://arxiv.org/abs/2407.20454"
    },
    {
      title: "A Fashion Item Recommendation Model in Hyperbolic Space",
      authors: "Ryotaro Shimizu, Yu Wang, Masanari Kimura, Yuki Hirakawa, Takashi Wada, Yuki Saito, Julian McAuley",
      venue: "CVPR Workshop",
      year: 2024,
      link: "https://arxiv.org/abs/2409.02599"
    },
    {
      title: "Generating, Reconstructing, and Representing Discrete and Continuous Data: Generalized Diffusion with Learnable Encoding-Decoding",
      authors: "Guangyi Liu*, Yu Wang*, Zeyu Feng*, Qiyu Wu, Liping Tang, Yuan Gao, Zhen Li, Shuguang Cui, Julian McAuley, Eric P. Xing, Zichao Yang, Zhiting Hu",
      venue: "ICML",
      year: 2024,
      link: "https://arxiv.org/abs/2402.19009"
    },
    {
      title: "Outlier Summarization via Human Interpretable Rules",
      authors: "Yuhao Deng, Yu Wang, Lei Cao, Lianpeng Qiao, Yu-Ping Wang, Yizhou Yan, Samuel Madden",
      venue: "VLDB",
      year: 2024,
      link: "https://www.vldb.org/pvldb/vol17/p1591-deng.pdf"
    },
    {
      title: "MemoryLLM: Towards Self-Updatable Large Language Models",
      authors: "Yu Wang, Yifan Gao, Xiusi Chen, Haoming Jiang, Shiyang Li, Jingfeng Yang, Qingyu Yin, Zheng Li, Xian Li, Bing Yin, Jingbo Shang, Julian McAuley",
      venue: "ICML",
      year: 2024,
      link: "https://arxiv.org/abs/2402.04624",
      github: "https://github.com/wangyu-ustc/MemoryLLM",
      selectedRank: 8
    },
    {
      title: "Deciphering Compatibility Relationships with Textual Descriptions via Extraction and Explanation",
      authors: "Yu Wang, Zexue He, Zhankui He, Hao Xu, Julian McAuley",
      venue: "AAAI",
      year: 2024,
      link: "https://arxiv.org/abs/2312.11554"
    },
    {
      title: "LVCHAT: Facilitating Long Video Comprehension",
      authors: "Yu Wang*, Zeyuan Zhang*, Julian McAuley, Zexue He",
      venue: "arXiv preprint",
      year: 2024,
      link: "https://arxiv.org/abs/2402.12079",
      github: "https://github.com/wangyu-ustc/LVChat"
    },
    {
      title: "MedEval: A Multi-Level, Multi-Task, and Multi-Domain Medical Benchmark for Language Model Evaluation",
      authors: "Zexue He, Yu Wang, An Yan, Yao Liu, Eric Y Chang, Amilcare Gentili, Julian McAuley, Chun-Nan Hsu",
      venue: "EMNLP",
      year: 2023,
      link: "https://arxiv.org/abs/2310.14088"
    },
    {
      title: "Learning Concise and Descriptive Attributes for Visual Recognition",
      authors: "An Yan*, Yu Wang*, Yiwu Zhong*, Chengyu Dong, Zexue He, Yujie Lu, William Yang Wang, Jingbo Shang, Julian McAuley",
      venue: "ICCV",
      year: 2023,
      link: "https://arxiv.org/abs/2308.03685"
    },
    {
      title: "AutoOD: Automatic Outlier Detection",
      authors: "Lei Cao, Yizhou Yan, Yu Wang, Samuel Madden, Elke A. Rundensteiner",
      venue: "SIGMOD",
      year: 2023,
      link: "https://dl.acm.org/doi/10.1145/3588700"
    },
    {
      title: "Robust and Interpretable Medical Image Classifiers via Concept Bottleneck Models",
      authors: "An Yan, Yu Wang, Petros Karypis, Zexue He, Chengyu Dong, Zihan Wang, Yiwu Zhong, Jingbo Shang, Amilcare Gentili, Chun-Nan Hsu, Julian McAuley",
      venue: "arXiv preprint",
      year: 2023,
      link: "https://arxiv.org/abs/2310.03182"
    },
    {
      title: "Controlling Bias Exposure for Fair Interpretable Predictions",
      authors: "Zexue He, Yu Wang, Julian McAuley, Bodhisattwa Prasad Majumder",
      venue: "Findings of EMNLP",
      year: 2022,
      link: "https://arxiv.org/abs/2210.07455"
    },
    {
      title: "Improving Out-of-Distribution Robustness via Selective Augmentation",
      authors: "Huaxiu Yao*, Yu Wang*, Sai Li, Weixin Liang, Linjun Zhang, James Zou, Chelsea Finn",
      venue: "ICML",
      year: 2022,
      link: "https://arxiv.org/abs/2201.00299"
    },
    {
      title: "Learning Robust Recommenders through Cross-Model Agreement",
      authors: "Yu Wang, Xin Xin, Zaiqiao Meng, Xiangnan He, Joemon Jose, Fuli Feng",
      venue: "WWW",
      year: 2022,
      link: "https://arxiv.org/abs/2105.09605",
      extension: {
        title: "Label Denoising through Cross-Model Agreement",
        authors: "Yu Wang, Xin Xin, Zaiqiao Meng, Joemon M. Jose, Fuli Feng",
        venue: "arXiv preprint",
        year: 2023,
        link: "https://arxiv.org/abs/2308.13976"
      }
    },
    {
      title: "Differentiable Invariant Causal Discovery",
      authors: "Yu Wang, An Zhang, Xiang Wang, Yancheng Yuan, Xiangnan He, Tat-Seng Chua",
      venue: "arXiv preprint",
      year: 2022,
      link: "https://arxiv.org/abs/2205.15638"
    },
    {
      title: "Meta-Learning with an Adaptive Scheduler",
      authors: "Huaxiu Yao*, Yu Wang*, Peilin Zhao, Mehrdad Mahdavi, Defu Lian, Ying Wei, Chelsea Finn",
      venue: "NeurIPS",
      year: 2021,
      link: "https://arxiv.org/abs/2110.14057"
    }
  ];

  const selectedPublications = allPublications
    .filter((pub): pub is Publication & { selectedRank: number } => pub.selectedRank !== undefined)
    .sort((a, b) => a.selectedRank - b.selectedRank);

  return (
    <div className="personal-website">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-info">
              <h1 className="name">Yu Wang</h1>
              <p className="title">Chief Scientist at Infinity Valley</p>
            </div>
            <nav className="navigation">
              <button 
                className="nav-button" 
                onClick={() => scrollToSection('about')}
              >
                About
              </button>
              <button 
                className="nav-button" 
                onClick={() => scrollToSection('publications')}
              >
                Publications
              </button>
              <button 
                className="nav-button" 
                onClick={() => scrollToSection('experiences')}
              >
                Experiences
              </button>
              <button 
                className="nav-button" 
                onClick={() => scrollToSection('all-publications')}
              >
                All Publications
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Basic Information */}
      <section id="about" className="basic-info">
        <div className="container">
          <div className="profile-container">
            <div className="profile-left">
              <img
                src={myPicture}
                alt="Yu Wang"
                className="profile-photo"
              />
              <div className="profile-links">
                <a href="https://scholar.google.com/citations?hl=en&user=n1pDIggAAAAJ" target="_blank" rel="noopener noreferrer" className="profile-link">Google Scholar</a>
              </div>
              <div className="contact-info-left">
                <div className="contact-item-left">
                  <strong>Email:</strong> yuw164@ucsd.edu
                </div>
              </div>
            </div>
            <div className="profile-right">
              <div className="info-card">
                <p>
                  I am currently Chief Scientist at Infinity Valley, where I work on building AI companions with persistent memory and emotionally intelligent interaction. My research focuses on enabling LLMs and language agents to remember, adapt, and learn over time through long-term memory systems, continual learning, reinforcement learning, and agent evaluation.
                </p>
                <p>
                  Previously, I was a Member of Technical Staff at <a href="https://x.ai/" target="_blank" rel="noopener noreferrer">xAI</a>, working on memory systems for Grok. I received my Ph.D. in Computer Science from UC San Diego, advised by Prof. <a href="https://cseweb.ucsd.edu/~jmcauley/" target="_blank" rel="noopener noreferrer">Julian McAuley</a>, and my B.S. from the School of the Gifted Young at USTC, advised by Prof. <a href="https://hexiangnan.github.io/" target="_blank" rel="noopener noreferrer">Xiangnan He</a>. I also interned at Amazon, MIT-IBM Watson AI Lab, Letta, and Anuttacon.
                </p>
                <p>
                  My work spans memory for LLMs (<a href="https://arxiv.org/abs/2402.04624" target="_blank" rel="noopener noreferrer">MemoryLLM</a>, <a href="https://arxiv.org/abs/2410.00487" target="_blank" rel="noopener noreferrer">SELF-PARAM</a>, <a href="https://arxiv.org/abs/2405.16720" target="_blank" rel="noopener noreferrer">LaW</a>, <a href="https://arxiv.org/abs/2502.00592" target="_blank" rel="noopener noreferrer">M+</a>) and language agents (<a href="https://arxiv.org/abs/2409.13265" target="_blank" rel="noopener noreferrer">LSCS</a>, <a href="https://arxiv.org/abs/2504.13171" target="_blank" rel="noopener noreferrer">Sleep-Time Compute</a>, <a href="https://arxiv.org/abs/2507.05257" target="_blank" rel="noopener noreferrer">MemoryAgentBench</a>, <a href="https://arxiv.org/abs/2507.07957" target="_blank" rel="noopener noreferrer">MIRIX</a>, <a href="https://arxiv.org/abs/2509.25911" target="_blank" rel="noopener noreferrer">Mem-α</a>, <a href="https://arxiv.org/abs/2605.20616" target="_blank" rel="noopener noreferrer">Auto-Dreamer</a>, <a href="https://proceedings.mlr.press/v306/he26am.html" target="_blank" rel="noopener noreferrer">MemoryArena</a>).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="publications">
        <div className="container">
          <h2 className="section-title">Selected Publications</h2>
          <PublicationList papers={selectedPublications} />
        </div>
      </section>

      {/* Experiences */}
      <section id="experiences" className="experiences">
        <div className="container">
          <h2 className="section-title">Experiences</h2>
          
          {/* Work Experiences */}
          <div className="experience-category-compact">
            <h3 className="category-title-compact">Work Experiences</h3>
            <div className="experience-list-compact">
              {workExperiences.map((exp, index) => (
                <div key={index} className="experience-item-compact">
                  <div className="experience-header-compact">
                    {exp.logo ? (
                      <img src={exp.logo} alt={exp.company} className="logo-img-compact" />
                    ) : (
                      <span className="logo-img-compact company-wordmark" aria-hidden="true">{exp.company}</span>
                    )}
                    <div className="experience-main-info">
                      <div className="experience-title-line">
                        <span className="experience-role-compact">{exp.role} @ {exp.company}</span>
                        <span className="experience-duration-compact">{exp.duration}</span>
                      </div>
                      <div className="experience-details">
                        {exp.mentor && (
                          <span className="experience-mentor-compact">
                            Mentor: {exp.mentorUrl ? (
                              <a href={exp.mentorUrl} target="_blank" rel="noopener noreferrer" className="mentor-link">
                                {exp.mentor}
                              </a>
                            ) : exp.mentor}
                          </span>
                        )}
                        <span className="experience-topic-compact">Topic: {exp.topic}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Research Experiences */}
          <div className="experience-category-compact">
            <h3 className="category-title-compact">Undergraduate Research Experiences</h3>
            <div className="experience-list-compact">
              {researchExperiences.map((exp, index) => (
                <div key={index} className="experience-item-compact">
                  <div className="experience-header-compact">
                    <img src={exp.badge} alt={exp.university} className="logo-img-compact" />
                    <div className="experience-main-info">
                      <div className="experience-title-line">
                        <span className="experience-role-compact">{exp.lab} @ {exp.university}</span>
                        <span className="experience-duration-compact">{exp.duration}</span>
                      </div>
                      <div className="experience-details">
                        <span className="experience-mentor-compact">
                          Advisor: <a href={exp.advisorUrl} target="_blank" rel="noopener noreferrer" className="mentor-link">
                            {exp.advisor}
                          </a>
                        </span>
                        <span className="experience-topic-compact">Topic: {exp.topic}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Experiences */}
          <div className="experience-category-compact">
            <h3 className="category-title-compact">Education</h3>
            <div className="experience-list-compact">
              {educationExperiences.map((exp, index) => (
                <div key={index} className="experience-item-compact">
                  <div className="experience-header-compact">
                    <img src={exp.badge} alt={exp.university} className="logo-img-compact" />
                    <div className="experience-main-info">
                      <div className="experience-title-line">
                        <span className="experience-role-compact">{exp.university}</span>
                        <span className="experience-duration-compact">{exp.duration}</span>
                      </div>
                      <div className="experience-details">
                        <span className="experience-topic-compact">{exp.degree}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="experience-category-compact" id="phd-thesis">
            <h3 className="category-title-compact">Ph.D. Thesis</h3>
            <a href="https://escholarship.org/content/qt2ws3x4hx/qt2ws3x4hx.pdf?v=lg" target="_blank" rel="noopener noreferrer" className="mentor-link">
              From Static Parameters to Updatable Memory: Enabling Large Language Model Agents to Remember, Adapt, and Learn
            </a>
            <p className="experience-topic-compact">UC San Diego · eScholarship, 2025</p>
          </div>

          <div className="experience-category-compact" id="honors">
            <h3 className="category-title-compact">Honors</h3>
            <p>
              <a href="https://finance.sina.com.cn/roll/2026-07-08/doc-inihapna8098867.shtml" target="_blank" rel="noopener noreferrer" className="mentor-link">AI25</a>
              {' '}· HongShan × MIT Technology Review China · 2025 cohort (announced July 2026)
            </p>
          </div>
        </div>
      </section>

      {/* All Publications */}
      <section id="all-publications" className="publications">
        <div className="container">
          <h2 className="section-title">All Publications</h2>
          <PublicationList papers={allPublications} />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Yu Wang. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PersonalWebsite;
