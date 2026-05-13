import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Download, Share2, Grid, Image as ImageIcon, MessageCircle, Heart, Star, Sun, Moon, ChevronDown, ChevronUp, Loader2 } from 'lucide-react';
import { useStore } from '../store';
import { QUOTES, INSPIRATIONAL_MESSAGES, STICKERS } from '../data/stickersData';
import html2canvas from 'html2canvas';

const TABS = [
  { id: 'templates', name: { ar: 'قوالب وعبارات', en: 'Templates & Quotes' }, icon: ImageIcon },
  { id: 'quotes', name: { ar: 'رسائل وإلهام', en: 'Messages & Inspiration' }, icon: MessageCircle },
  { id: 'stickers', name: { ar: 'ملصقات ومناسبات', en: 'Stickers & Occasions' }, icon: Star },
];

const BACKGROUND_IMAGES = [
  'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1564507004663-b6dfb3c824d5?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=800&q=80',
  `linear-gradient(221deg, hsl(200, 63%, 76%) 0%, hsl(262, 63%, 69%) 100%)`,
  `linear-gradient(116deg, hsl(278, 76%, 82%) 0%, hsl(327, 76%, 78%) 100%)`,
  `linear-gradient(134deg, hsl(333, 86%, 79%) 0%, hsl(45, 86%, 70%) 100%)`,
  `linear-gradient(89deg, hsl(350, 78%, 71%) 0%, hsl(45, 78%, 70%) 100%)`,
  `linear-gradient(324deg, hsl(131, 63%, 72%) 0%, hsl(258, 63%, 62%) 100%)`,
  `linear-gradient(144deg, hsl(28, 62%, 78%) 0%, hsl(142, 62%, 61%) 100%)`,
  `linear-gradient(151deg, hsl(53, 83%, 71%) 0%, hsl(124, 83%, 67%) 100%)`,
  `linear-gradient(180deg, hsl(190, 83%, 83%) 0%, hsl(271, 83%, 63%) 100%)`,
  `linear-gradient(240deg, hsl(241, 78%, 81%) 0%, hsl(297, 78%, 61%) 100%)`,
  `linear-gradient(294deg, hsl(136, 88%, 82%) 0%, hsl(212, 88%, 72%) 100%)`,
  `linear-gradient(2deg, hsl(8, 86%, 83%) 0%, hsl(78, 86%, 69%) 100%)`,
  `linear-gradient(342deg, hsl(205, 61%, 79%) 0%, hsl(326, 61%, 61%) 100%)`,
  `linear-gradient(48deg, hsl(163, 89%, 86%) 0%, hsl(261, 89%, 65%) 100%)`,
  `linear-gradient(321deg, hsl(74, 69%, 89%) 0%, hsl(122, 69%, 71%) 100%)`,
  `linear-gradient(325deg, hsl(74, 86%, 85%) 0%, hsl(128, 86%, 68%) 100%)`,
  `linear-gradient(84deg, hsl(77, 69%, 80%) 0%, hsl(130, 69%, 67%) 100%)`,
  `linear-gradient(269deg, hsl(79, 82%, 88%) 0%, hsl(182, 82%, 74%) 100%)`,
  `linear-gradient(82deg, hsl(195, 62%, 88%) 0%, hsl(327, 62%, 68%) 100%)`,
  `linear-gradient(288deg, hsl(241, 75%, 72%) 0%, hsl(13, 75%, 65%) 100%)`,
  `linear-gradient(133deg, hsl(101, 68%, 71%) 0%, hsl(222, 68%, 61%) 100%)`,
  `linear-gradient(38deg, hsl(328, 80%, 74%) 0%, hsl(97, 80%, 68%) 100%)`,
  `linear-gradient(12deg, hsl(322, 73%, 79%) 0%, hsl(60, 73%, 67%) 100%)`,
  `linear-gradient(195deg, hsl(34, 61%, 85%) 0%, hsl(158, 61%, 73%) 100%)`,
  `linear-gradient(247deg, hsl(328, 76%, 83%) 0%, hsl(102, 76%, 72%) 100%)`,
  `linear-gradient(279deg, hsl(235, 66%, 72%) 0%, hsl(4, 66%, 61%) 100%)`,
  `linear-gradient(152deg, hsl(257, 75%, 76%) 0%, hsl(359, 75%, 74%) 100%)`,
  `linear-gradient(65deg, hsl(74, 87%, 76%) 0%, hsl(122, 87%, 64%) 100%)`,
  `linear-gradient(217deg, hsl(359, 79%, 72%) 0%, hsl(102, 79%, 78%) 100%)`,
  `linear-gradient(216deg, hsl(139, 72%, 87%) 0%, hsl(197, 72%, 76%) 100%)`,
  `linear-gradient(349deg, hsl(3, 87%, 75%) 0%, hsl(124, 87%, 70%) 100%)`,
  `linear-gradient(242deg, hsl(310, 77%, 70%) 0%, hsl(61, 77%, 74%) 100%)`,
  `linear-gradient(337deg, hsl(299, 62%, 78%) 0%, hsl(44, 62%, 63%) 100%)`,
  `linear-gradient(203deg, hsl(49, 88%, 84%) 0%, hsl(113, 88%, 67%) 100%)`,
  `linear-gradient(218deg, hsl(331, 89%, 86%) 0%, hsl(58, 89%, 61%) 100%)`,
  `linear-gradient(51deg, hsl(88, 60%, 87%) 0%, hsl(136, 60%, 69%) 100%)`,
  `linear-gradient(63deg, hsl(213, 84%, 71%) 0%, hsl(282, 84%, 65%) 100%)`,
  `linear-gradient(304deg, hsl(14, 75%, 84%) 0%, hsl(66, 75%, 60%) 100%)`,
  `linear-gradient(76deg, hsl(190, 80%, 73%) 0%, hsl(242, 80%, 64%) 100%)`,
  `linear-gradient(288deg, hsl(100, 62%, 89%) 0%, hsl(178, 62%, 79%) 100%)`,
  `linear-gradient(338deg, hsl(348, 70%, 86%) 0%, hsl(69, 70%, 62%) 100%)`,
  `linear-gradient(330deg, hsl(254, 67%, 83%) 0%, hsl(342, 67%, 69%) 100%)`,
  `linear-gradient(350deg, hsl(42, 86%, 76%) 0%, hsl(148, 86%, 65%) 100%)`,
  `linear-gradient(16deg, hsl(275, 65%, 88%) 0%, hsl(30, 65%, 67%) 100%)`,
  `linear-gradient(64deg, hsl(93, 67%, 71%) 0%, hsl(201, 67%, 78%) 100%)`,
  `linear-gradient(339deg, hsl(149, 71%, 75%) 0%, hsl(250, 71%, 72%) 100%)`,
  `linear-gradient(254deg, hsl(229, 89%, 86%) 0%, hsl(319, 89%, 60%) 100%)`,
  `linear-gradient(10deg, hsl(86, 77%, 72%) 0%, hsl(207, 77%, 79%) 100%)`,
  `linear-gradient(280deg, hsl(50, 86%, 85%) 0%, hsl(161, 86%, 74%) 100%)`,
  `linear-gradient(57deg, hsl(185, 72%, 85%) 0%, hsl(239, 72%, 61%) 100%)`,
  `linear-gradient(261deg, hsl(291, 64%, 76%) 0%, hsl(29, 64%, 73%) 100%)`,
  `linear-gradient(345deg, hsl(90, 76%, 71%) 0%, hsl(192, 76%, 63%) 100%)`,
  `linear-gradient(146deg, hsl(309, 64%, 86%) 0%, hsl(16, 64%, 77%) 100%)`,
  `linear-gradient(226deg, hsl(228, 80%, 87%) 0%, hsl(309, 80%, 78%) 100%)`,
  `linear-gradient(218deg, hsl(356, 83%, 76%) 0%, hsl(71, 83%, 65%) 100%)`,
  `linear-gradient(181deg, hsl(318, 75%, 75%) 0%, hsl(6, 75%, 77%) 100%)`,
  `linear-gradient(172deg, hsl(259, 63%, 75%) 0%, hsl(354, 63%, 60%) 100%)`,
  `linear-gradient(41deg, hsl(110, 66%, 77%) 0%, hsl(170, 66%, 66%) 100%)`,
  `linear-gradient(323deg, hsl(260, 86%, 77%) 0%, hsl(324, 86%, 69%) 100%)`,
  `linear-gradient(255deg, hsl(70, 70%, 83%) 0%, hsl(193, 70%, 65%) 100%)`,
  `linear-gradient(345deg, hsl(218, 70%, 70%) 0%, hsl(333, 70%, 67%) 100%)`,
  `linear-gradient(329deg, hsl(235, 84%, 74%) 0%, hsl(1, 84%, 70%) 100%)`,
  `linear-gradient(200deg, hsl(354, 67%, 74%) 0%, hsl(66, 67%, 75%) 100%)`,
  `linear-gradient(181deg, hsl(20, 84%, 72%) 0%, hsl(91, 84%, 75%) 100%)`,
  `linear-gradient(74deg, hsl(213, 60%, 73%) 0%, hsl(287, 60%, 65%) 100%)`,
  `linear-gradient(317deg, hsl(285, 75%, 79%) 0%, hsl(34, 75%, 68%) 100%)`,
  `linear-gradient(190deg, hsl(331, 78%, 85%) 0%, hsl(77, 78%, 69%) 100%)`,
  `linear-gradient(174deg, hsl(91, 67%, 82%) 0%, hsl(181, 67%, 68%) 100%)`,
  `linear-gradient(19deg, hsl(37, 61%, 86%) 0%, hsl(151, 61%, 63%) 100%)`,
  `linear-gradient(2deg, hsl(296, 64%, 86%) 0%, hsl(57, 64%, 73%) 100%)`,
  `linear-gradient(359deg, hsl(345, 78%, 70%) 0%, hsl(67, 78%, 65%) 100%)`,
  `linear-gradient(239deg, hsl(74, 61%, 86%) 0%, hsl(160, 61%, 75%) 100%)`,
  `linear-gradient(274deg, hsl(201, 74%, 79%) 0%, hsl(288, 74%, 78%) 100%)`,
  `linear-gradient(127deg, hsl(137, 70%, 72%) 0%, hsl(236, 70%, 65%) 100%)`,
  `linear-gradient(75deg, hsl(54, 63%, 84%) 0%, hsl(127, 63%, 77%) 100%)`,
  `linear-gradient(212deg, hsl(5, 89%, 80%) 0%, hsl(100, 89%, 65%) 100%)`,
  `linear-gradient(270deg, hsl(337, 75%, 72%) 0%, hsl(56, 75%, 74%) 100%)`,
  `linear-gradient(169deg, hsl(139, 79%, 83%) 0%, hsl(255, 79%, 63%) 100%)`,
  `linear-gradient(46deg, hsl(182, 86%, 84%) 0%, hsl(315, 86%, 61%) 100%)`,
  `linear-gradient(62deg, hsl(250, 77%, 72%) 0%, hsl(358, 77%, 77%) 100%)`,
  `linear-gradient(357deg, hsl(321, 81%, 75%) 0%, hsl(29, 81%, 68%) 100%)`,
  `linear-gradient(129deg, hsl(283, 85%, 76%) 0%, hsl(4, 85%, 68%) 100%)`,
  `linear-gradient(282deg, hsl(97, 66%, 79%) 0%, hsl(210, 66%, 60%) 100%)`,
  `linear-gradient(295deg, hsl(103, 87%, 80%) 0%, hsl(204, 87%, 63%) 100%)`,
  `linear-gradient(109deg, hsl(128, 65%, 71%) 0%, hsl(235, 65%, 72%) 100%)`,
  `linear-gradient(65deg, hsl(136, 70%, 79%) 0%, hsl(227, 70%, 63%) 100%)`,
  `linear-gradient(341deg, hsl(274, 73%, 82%) 0%, hsl(33, 73%, 76%) 100%)`,
  `linear-gradient(349deg, hsl(59, 89%, 70%) 0%, hsl(150, 89%, 77%) 100%)`,
  `linear-gradient(203deg, hsl(18, 71%, 70%) 0%, hsl(82, 71%, 77%) 100%)`,
  `linear-gradient(236deg, hsl(186, 60%, 73%) 0%, hsl(305, 60%, 61%) 100%)`,
  `linear-gradient(325deg, hsl(283, 74%, 74%) 0%, hsl(16, 74%, 77%) 100%)`,
  `linear-gradient(23deg, hsl(183, 82%, 73%) 0%, hsl(259, 82%, 61%) 100%)`,
  `linear-gradient(222deg, hsl(292, 78%, 85%) 0%, hsl(19, 78%, 68%) 100%)`,
  `linear-gradient(177deg, hsl(116, 81%, 86%) 0%, hsl(167, 81%, 78%) 100%)`,
  `linear-gradient(64deg, hsl(357, 79%, 74%) 0%, hsl(101, 79%, 75%) 100%)`,
  `linear-gradient(140deg, hsl(44, 84%, 87%) 0%, hsl(111, 84%, 74%) 100%)`,
  `linear-gradient(170deg, hsl(338, 89%, 80%) 0%, hsl(101, 89%, 72%) 100%)`,
  `linear-gradient(291deg, hsl(63, 84%, 77%) 0%, hsl(166, 84%, 65%) 100%)`,
  `linear-gradient(26deg, hsl(108, 62%, 80%) 0%, hsl(154, 62%, 64%) 100%)`,
  `linear-gradient(251deg, hsl(331, 77%, 73%) 0%, hsl(33, 77%, 75%) 100%)`,
  `linear-gradient(265deg, hsl(114, 61%, 79%) 0%, hsl(176, 61%, 79%) 100%)`,
  `linear-gradient(4deg, hsl(339, 80%, 76%) 0%, hsl(105, 80%, 68%) 100%)`,
  `linear-gradient(271deg, hsl(346, 72%, 73%) 0%, hsl(108, 72%, 74%) 100%)`,
  `linear-gradient(325deg, hsl(243, 78%, 87%) 0%, hsl(352, 78%, 63%) 100%)`,
  `linear-gradient(235deg, hsl(357, 68%, 76%) 0%, hsl(68, 68%, 61%) 100%)`,
  `linear-gradient(194deg, hsl(76, 62%, 75%) 0%, hsl(195, 62%, 60%) 100%)`,
  `linear-gradient(344deg, hsl(213, 82%, 74%) 0%, hsl(261, 82%, 72%) 100%)`,
  `linear-gradient(267deg, hsl(20, 80%, 80%) 0%, hsl(138, 80%, 72%) 100%)`,
  `linear-gradient(270deg, hsl(58, 63%, 70%) 0%, hsl(182, 63%, 64%) 100%)`,
  `linear-gradient(22deg, hsl(340, 79%, 77%) 0%, hsl(40, 79%, 62%) 100%)`,
  `linear-gradient(268deg, hsl(336, 83%, 71%) 0%, hsl(45, 83%, 71%) 100%)`,
  `linear-gradient(251deg, hsl(155, 84%, 84%) 0%, hsl(232, 84%, 61%) 100%)`,
  `linear-gradient(33deg, hsl(197, 89%, 83%) 0%, hsl(307, 89%, 71%) 100%)`,
  `linear-gradient(264deg, hsl(271, 72%, 70%) 0%, hsl(338, 72%, 69%) 100%)`,
  `linear-gradient(86deg, hsl(296, 64%, 81%) 0%, hsl(46, 64%, 74%) 100%)`,
  `linear-gradient(46deg, hsl(29, 67%, 74%) 0%, hsl(163, 67%, 65%) 100%)`,
  `linear-gradient(24deg, hsl(100, 64%, 71%) 0%, hsl(201, 64%, 67%) 100%)`,
  `linear-gradient(108deg, hsl(110, 60%, 81%) 0%, hsl(164, 60%, 72%) 100%)`,
  `linear-gradient(156deg, hsl(39, 79%, 84%) 0%, hsl(116, 79%, 79%) 100%)`,
  `linear-gradient(120deg, hsl(77, 87%, 82%) 0%, hsl(187, 87%, 62%) 100%)`,
  `linear-gradient(292deg, hsl(243, 84%, 71%) 0%, hsl(352, 84%, 70%) 100%)`,
  `linear-gradient(37deg, hsl(289, 65%, 75%) 0%, hsl(1, 65%, 64%) 100%)`,
  `linear-gradient(344deg, hsl(232, 66%, 89%) 0%, hsl(354, 66%, 69%) 100%)`,
  `linear-gradient(249deg, hsl(257, 66%, 82%) 0%, hsl(28, 66%, 75%) 100%)`,
  `linear-gradient(116deg, hsl(0, 75%, 82%) 0%, hsl(69, 75%, 79%) 100%)`,
  `linear-gradient(68deg, hsl(236, 85%, 82%) 0%, hsl(292, 85%, 71%) 100%)`,
  `linear-gradient(66deg, hsl(88, 89%, 88%) 0%, hsl(219, 89%, 72%) 100%)`,
  `linear-gradient(168deg, hsl(179, 64%, 82%) 0%, hsl(313, 64%, 71%) 100%)`,
  `linear-gradient(187deg, hsl(193, 82%, 78%) 0%, hsl(279, 82%, 70%) 100%)`,
  `linear-gradient(299deg, hsl(238, 70%, 73%) 0%, hsl(10, 70%, 69%) 100%)`,
  `linear-gradient(4deg, hsl(10, 77%, 86%) 0%, hsl(71, 77%, 77%) 100%)`,
  `linear-gradient(132deg, hsl(139, 87%, 73%) 0%, hsl(258, 87%, 64%) 100%)`,
  `linear-gradient(172deg, hsl(308, 84%, 77%) 0%, hsl(23, 84%, 78%) 100%)`,
  `linear-gradient(199deg, hsl(314, 65%, 89%) 0%, hsl(7, 65%, 62%) 100%)`,
  `linear-gradient(287deg, hsl(160, 64%, 81%) 0%, hsl(245, 64%, 79%) 100%)`,
  `linear-gradient(344deg, hsl(4, 87%, 81%) 0%, hsl(71, 87%, 68%) 100%)`,
  `linear-gradient(266deg, hsl(161, 62%, 72%) 0%, hsl(207, 62%, 74%) 100%)`,
  `linear-gradient(227deg, hsl(211, 62%, 75%) 0%, hsl(278, 62%, 61%) 100%)`,
  `linear-gradient(295deg, hsl(191, 86%, 77%) 0%, hsl(324, 86%, 70%) 100%)`,
  `linear-gradient(192deg, hsl(204, 60%, 85%) 0%, hsl(288, 60%, 74%) 100%)`,
  `linear-gradient(84deg, hsl(356, 74%, 85%) 0%, hsl(88, 74%, 62%) 100%)`,
  `linear-gradient(134deg, hsl(77, 88%, 78%) 0%, hsl(168, 88%, 62%) 100%)`,
  `linear-gradient(87deg, hsl(31, 75%, 87%) 0%, hsl(115, 75%, 64%) 100%)`,
  `linear-gradient(314deg, hsl(178, 87%, 83%) 0%, hsl(300, 87%, 66%) 100%)`,
  `linear-gradient(65deg, hsl(0, 73%, 74%) 0%, hsl(88, 73%, 78%) 100%)`,
  `linear-gradient(177deg, hsl(245, 76%, 88%) 0%, hsl(314, 76%, 69%) 100%)`,
  `linear-gradient(264deg, hsl(241, 83%, 70%) 0%, hsl(7, 83%, 71%) 100%)`,
  `linear-gradient(121deg, hsl(21, 62%, 73%) 0%, hsl(98, 62%, 61%) 100%)`,
  `linear-gradient(5deg, hsl(16, 62%, 76%) 0%, hsl(116, 62%, 61%) 100%)`,
  `linear-gradient(98deg, hsl(332, 65%, 71%) 0%, hsl(18, 65%, 76%) 100%)`,
  `linear-gradient(224deg, hsl(143, 60%, 70%) 0%, hsl(275, 60%, 65%) 100%)`,
  `linear-gradient(127deg, hsl(207, 63%, 76%) 0%, hsl(270, 63%, 64%) 100%)`,
  `linear-gradient(288deg, hsl(19, 77%, 77%) 0%, hsl(134, 77%, 72%) 100%)`,
  `linear-gradient(153deg, hsl(239, 68%, 89%) 0%, hsl(331, 68%, 76%) 100%)`,
  `linear-gradient(82deg, hsl(246, 86%, 79%) 0%, hsl(291, 86%, 62%) 100%)`,
  `linear-gradient(87deg, hsl(138, 72%, 72%) 0%, hsl(247, 72%, 67%) 100%)`,
  `linear-gradient(165deg, hsl(70, 69%, 75%) 0%, hsl(153, 69%, 79%) 100%)`,
  `linear-gradient(229deg, hsl(132, 65%, 85%) 0%, hsl(207, 65%, 66%) 100%)`,
  `linear-gradient(206deg, hsl(239, 73%, 71%) 0%, hsl(329, 73%, 74%) 100%)`,
  `linear-gradient(107deg, hsl(145, 63%, 78%) 0%, hsl(232, 63%, 64%) 100%)`,
  `linear-gradient(34deg, hsl(109, 64%, 78%) 0%, hsl(220, 64%, 60%) 100%)`,
  `linear-gradient(214deg, hsl(295, 70%, 71%) 0%, hsl(35, 70%, 75%) 100%)`,
  `linear-gradient(254deg, hsl(308, 89%, 73%) 0%, hsl(74, 89%, 75%) 100%)`,
  `linear-gradient(271deg, hsl(112, 67%, 84%) 0%, hsl(244, 67%, 79%) 100%)`,
  `linear-gradient(237deg, hsl(198, 66%, 72%) 0%, hsl(291, 66%, 66%) 100%)`,
  `linear-gradient(197deg, hsl(196, 88%, 77%) 0%, hsl(321, 88%, 77%) 100%)`,
  `linear-gradient(87deg, hsl(187, 80%, 85%) 0%, hsl(270, 80%, 63%) 100%)`,
  `linear-gradient(234deg, hsl(222, 79%, 84%) 0%, hsl(336, 79%, 64%) 100%)`,
  `linear-gradient(248deg, hsl(285, 76%, 76%) 0%, hsl(10, 76%, 74%) 100%)`,
  `linear-gradient(94deg, hsl(179, 76%, 73%) 0%, hsl(268, 76%, 62%) 100%)`,
  `linear-gradient(64deg, hsl(97, 77%, 86%) 0%, hsl(188, 77%, 72%) 100%)`,
  `linear-gradient(14deg, hsl(298, 61%, 75%) 0%, hsl(45, 61%, 71%) 100%)`,
  `linear-gradient(348deg, hsl(201, 76%, 82%) 0%, hsl(265, 76%, 78%) 100%)`,
  `linear-gradient(11deg, hsl(23, 85%, 84%) 0%, hsl(141, 85%, 66%) 100%)`,
  `linear-gradient(152deg, hsl(193, 70%, 75%) 0%, hsl(259, 70%, 75%) 100%)`,
  `linear-gradient(95deg, hsl(79, 88%, 75%) 0%, hsl(167, 88%, 74%) 100%)`,
  `linear-gradient(59deg, hsl(154, 85%, 79%) 0%, hsl(210, 85%, 68%) 100%)`,
  `linear-gradient(242deg, hsl(187, 87%, 79%) 0%, hsl(232, 87%, 75%) 100%)`,
  `linear-gradient(85deg, hsl(355, 75%, 79%) 0%, hsl(50, 75%, 71%) 100%)`,
  `linear-gradient(63deg, hsl(247, 75%, 86%) 0%, hsl(341, 75%, 79%) 100%)`,
  `linear-gradient(137deg, hsl(19, 82%, 86%) 0%, hsl(136, 82%, 63%) 100%)`,
  `linear-gradient(167deg, hsl(25, 78%, 75%) 0%, hsl(82, 78%, 78%) 100%)`,
  `linear-gradient(336deg, hsl(296, 70%, 87%) 0%, hsl(29, 70%, 66%) 100%)`,
  `linear-gradient(10deg, hsl(353, 73%, 76%) 0%, hsl(121, 73%, 66%) 100%)`,
  `linear-gradient(305deg, hsl(335, 74%, 72%) 0%, hsl(21, 74%, 64%) 100%)`,
  `linear-gradient(89deg, hsl(269, 60%, 81%) 0%, hsl(14, 60%, 70%) 100%)`,
  `linear-gradient(91deg, hsl(269, 76%, 89%) 0%, hsl(322, 76%, 60%) 100%)`,
  `linear-gradient(338deg, hsl(324, 74%, 75%) 0%, hsl(51, 74%, 68%) 100%)`,
  `linear-gradient(301deg, hsl(188, 88%, 75%) 0%, hsl(272, 88%, 75%) 100%)`,
  `linear-gradient(47deg, hsl(260, 69%, 79%) 0%, hsl(21, 69%, 75%) 100%)`,
  `linear-gradient(227deg, hsl(54, 78%, 78%) 0%, hsl(99, 78%, 61%) 100%)`,
  `linear-gradient(343deg, hsl(316, 81%, 79%) 0%, hsl(43, 81%, 69%) 100%)`,
  `linear-gradient(299deg, hsl(145, 77%, 75%) 0%, hsl(261, 77%, 63%) 100%)`,
  `linear-gradient(22deg, hsl(79, 78%, 79%) 0%, hsl(132, 78%, 76%) 100%)`,
  `linear-gradient(61deg, hsl(272, 89%, 88%) 0%, hsl(23, 89%, 74%) 100%)`,
  `linear-gradient(182deg, hsl(190, 82%, 85%) 0%, hsl(295, 82%, 71%) 100%)`,
  `linear-gradient(0deg, hsl(64, 83%, 75%) 0%, hsl(161, 83%, 62%) 100%)`,
  `linear-gradient(13deg, hsl(189, 85%, 75%) 0%, hsl(234, 85%, 76%) 100%)`,
  `linear-gradient(325deg, hsl(126, 82%, 87%) 0%, hsl(202, 82%, 76%) 100%)`,
  `linear-gradient(50deg, hsl(125, 78%, 82%) 0%, hsl(205, 78%, 76%) 100%)`,
  `linear-gradient(111deg, hsl(245, 61%, 73%) 0%, hsl(326, 61%, 72%) 100%)`,
  `linear-gradient(227deg, hsl(301, 68%, 86%) 0%, hsl(22, 68%, 76%) 100%)`,
  `linear-gradient(129deg, hsl(226, 80%, 83%) 0%, hsl(281, 80%, 78%) 100%)`,
  `linear-gradient(88deg, hsl(319, 67%, 73%) 0%, hsl(36, 67%, 69%) 100%)`,
  `linear-gradient(349deg, hsl(160, 85%, 79%) 0%, hsl(291, 85%, 60%) 100%)`,
  `linear-gradient(5deg, hsl(64, 63%, 84%) 0%, hsl(131, 63%, 60%) 100%)`,
  `linear-gradient(289deg, hsl(5, 77%, 71%) 0%, hsl(93, 77%, 63%) 100%)`,
  `linear-gradient(267deg, hsl(295, 69%, 85%) 0%, hsl(342, 69%, 75%) 100%)`,
  `linear-gradient(340deg, hsl(67, 69%, 86%) 0%, hsl(128, 69%, 65%) 100%)`,
  `linear-gradient(213deg, hsl(156, 89%, 88%) 0%, hsl(239, 89%, 77%) 100%)`,
  `linear-gradient(231deg, hsl(215, 86%, 77%) 0%, hsl(292, 86%, 60%) 100%)`,
  `linear-gradient(283deg, hsl(131, 60%, 81%) 0%, hsl(221, 60%, 73%) 100%)`,
  `linear-gradient(116deg, hsl(104, 86%, 81%) 0%, hsl(192, 86%, 62%) 100%)`,
  `linear-gradient(169deg, hsl(52, 76%, 70%) 0%, hsl(147, 76%, 62%) 100%)`,
  `linear-gradient(142deg, hsl(146, 73%, 82%) 0%, hsl(235, 73%, 78%) 100%)`,
  `linear-gradient(4deg, hsl(24, 62%, 77%) 0%, hsl(85, 62%, 68%) 100%)`,
  `linear-gradient(325deg, hsl(232, 78%, 85%) 0%, hsl(350, 78%, 72%) 100%)`,
  `linear-gradient(221deg, hsl(24, 60%, 86%) 0%, hsl(129, 60%, 68%) 100%)`,
  `linear-gradient(127deg, hsl(78, 76%, 79%) 0%, hsl(197, 76%, 76%) 100%)`,
  `linear-gradient(323deg, hsl(222, 62%, 77%) 0%, hsl(349, 62%, 75%) 100%)`,
  `linear-gradient(181deg, hsl(96, 72%, 85%) 0%, hsl(202, 72%, 63%) 100%)`,
  `linear-gradient(193deg, hsl(260, 72%, 74%) 0%, hsl(1, 72%, 79%) 100%)`,
  `linear-gradient(58deg, hsl(351, 62%, 84%) 0%, hsl(37, 62%, 77%) 100%)`,
  `linear-gradient(208deg, hsl(199, 74%, 77%) 0%, hsl(293, 74%, 78%) 100%)`,
  `linear-gradient(42deg, hsl(36, 62%, 75%) 0%, hsl(164, 62%, 73%) 100%)`,
  `linear-gradient(282deg, hsl(46, 87%, 88%) 0%, hsl(180, 87%, 62%) 100%)`,
  `linear-gradient(280deg, hsl(114, 86%, 84%) 0%, hsl(241, 86%, 69%) 100%)`,
  `linear-gradient(262deg, hsl(198, 67%, 83%) 0%, hsl(312, 67%, 72%) 100%)`,
  `linear-gradient(167deg, hsl(259, 78%, 80%) 0%, hsl(349, 78%, 75%) 100%)`,
  `linear-gradient(28deg, hsl(68, 70%, 75%) 0%, hsl(147, 70%, 63%) 100%)`,
  `linear-gradient(102deg, hsl(36, 66%, 83%) 0%, hsl(120, 66%, 77%) 100%)`,
  `linear-gradient(308deg, hsl(353, 81%, 80%) 0%, hsl(105, 81%, 69%) 100%)`,
  `linear-gradient(302deg, hsl(243, 75%, 76%) 0%, hsl(288, 75%, 61%) 100%)`,
  `linear-gradient(126deg, hsl(104, 89%, 83%) 0%, hsl(218, 89%, 77%) 100%)`,
  `linear-gradient(103deg, hsl(39, 72%, 76%) 0%, hsl(142, 72%, 78%) 100%)`,
  `linear-gradient(281deg, hsl(260, 88%, 73%) 0%, hsl(317, 88%, 73%) 100%)`,
  `linear-gradient(276deg, hsl(15, 73%, 76%) 0%, hsl(68, 73%, 66%) 100%)`,
  `linear-gradient(347deg, hsl(86, 66%, 82%) 0%, hsl(175, 66%, 73%) 100%)`,
  `linear-gradient(77deg, hsl(253, 69%, 73%) 0%, hsl(352, 69%, 62%) 100%)`,
  `linear-gradient(272deg, hsl(229, 63%, 77%) 0%, hsl(326, 63%, 77%) 100%)`,
  `linear-gradient(268deg, hsl(339, 88%, 73%) 0%, hsl(102, 88%, 68%) 100%)`,
  `linear-gradient(358deg, hsl(277, 65%, 70%) 0%, hsl(337, 65%, 74%) 100%)`,
  `linear-gradient(332deg, hsl(27, 89%, 71%) 0%, hsl(149, 89%, 79%) 100%)`,
  `linear-gradient(78deg, hsl(38, 89%, 74%) 0%, hsl(99, 89%, 66%) 100%)`,
  `linear-gradient(316deg, hsl(82, 81%, 74%) 0%, hsl(173, 81%, 64%) 100%)`,
  `linear-gradient(332deg, hsl(343, 82%, 79%) 0%, hsl(60, 82%, 76%) 100%)`,
  `linear-gradient(267deg, hsl(195, 81%, 78%) 0%, hsl(266, 81%, 74%) 100%)`,
  `linear-gradient(107deg, hsl(215, 60%, 77%) 0%, hsl(295, 60%, 71%) 100%)`,
  `linear-gradient(82deg, hsl(293, 84%, 81%) 0%, hsl(38, 84%, 64%) 100%)`,
  `linear-gradient(172deg, hsl(147, 84%, 89%) 0%, hsl(231, 84%, 74%) 100%)`,
  `linear-gradient(123deg, hsl(182, 85%, 82%) 0%, hsl(316, 85%, 77%) 100%)`
];


export function StickersScreen() {
  const language = useStore(s => s.language);
  const navigate = useStore(s => s.navigate);
  const [activeTab, setActiveTab] = useState('templates');
  const [expandedGroup, setExpandedGroup] = useState<number | null>(0);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const handleShare = async (text: string) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'تطبيق أذكاري',
          text: text,
        });
      } else {
        await navigator.clipboard.writeText(text);
        alert(language === 'ar' ? 'تم نسخ النص!' : 'Text copied!');
      }
    } catch (err) {
      console.log('Error sharing', err);
    }
  };

  const shareAsImage = async (elementId: string, fallbackText: string) => {
    const el = document.getElementById(elementId);
    if (!el) {
       handleShare(fallbackText);
       return;
    }
    
    setIsGeneratingImage(true);
    try {
      // Hide share buttons temporarily if needed, but since we are capturing the element,
      // it's better if we just temporarily hide buttons in CSS or capture as is since buttons look nice.
      // Wait for any animations
      await new Promise(r => setTimeout(r, 100));
      
      const canvas = await html2canvas(el, {
         scale: 3, // higher quality
         useCORS: true,
         backgroundColor: null, // transparent to inherit
      });

      canvas.toBlob(async (blob) => {
         if (!blob) return;
         const file = new File([blob], `sticker.png`, { type: 'image/png' });
         
         const shareData = {
           files: [file],
           title: 'ملصق أذكاري',
         };

         try {
           if (navigator.canShare && navigator.canShare(shareData)) {
             await navigator.share(shareData);
           } else {
              // fallback download
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'sticker.png';
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
           }
         } catch (shareErr: any) {
             if (shareErr.name !== 'AbortError' && !shareErr.message?.includes('canceled')) {
                handleShare(fallbackText);
             }
         }
      }, 'image/png', 1.0);
    } catch(err) {
       console.error("Error generating image", err);
       handleShare(fallbackText);
    } finally {
       setIsGeneratingImage(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 h-full bg-light border-x border-border max-w-md mx-auto w-full relative">
      <div className="pt-12 pb-4 px-6 bg-mid border-b border-border shadow-sm sticky top-0 z-20 flex items-center justify-between">
        <button 
          onClick={() => navigate('more')}
          className="p-2 hover:bg-light rounded-full transition-colors active:scale-95"
        >
          <ChevronRight size={24} className="text-text rtl:rotate-180" />
        </button>
        <h1 className="text-xl font-bold text-text">
          {language === 'ar' ? 'ملصقاتي' : 'My Stickers'}
        </h1>
        <div className="w-10" />
      </div>

      {/* Tabs */}
      <div className="flex px-4 py-3 gap-2 overflow-x-auto hide-scrollbar border-b border-border bg-mid sticky top-[73px] z-10 shrink-0">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all flex-shrink-0 ${
                isActive 
                  ? 'bg-gold text-white shadow-md' 
                  : 'bg-light text-light hover:bg-hover'
              }`}
            >
              <Icon size={16} />
              <span className="font-bold text-sm">{tab.name[language as 'ar'|'en']}</span>
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'templates' && (
              <div className="grid grid-cols-1 gap-4">
                {QUOTES.map((quote, idx) => {
                  const bgImage = BACKGROUND_IMAGES[idx % BACKGROUND_IMAGES.length];
                  const elementId = `template-sticker-${idx}`;
                  return (
                    <div key={idx} id={elementId} className="relative rounded-2xl overflow-hidden aspect-video shadow-md group">
                      <div 
                        className="absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-700"
                        style={{ 
                          background: bgImage.includes('http') ? `url(${bgImage}) center/cover` : bgImage 
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-6 text-center">
                        <p className="text-white font-arabic text-xl md:text-2xl font-bold leading-relaxed drop-shadow-md">
                          "{quote}"
                        </p>
                      </div>
                      <div className="absolute bottom-3 left-3 flex gap-2">
                        <button 
                          onClick={() => shareAsImage(elementId, quote)}
                          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors shadow-sm"
                          data-html2canvas-ignore="true"
                        >
                          <Share2 size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'quotes' && (
              <div className="grid grid-cols-1 gap-4">
                {INSPIRATIONAL_MESSAGES.map((msg, idx) => {
                  const elementId = `quote-sticker-${idx}`;
                  return (
                  <div key={idx} id={elementId} className={`p-6 rounded-3xl shadow-sm relative ${msg.color}`}>
                    <div className="absolute top-4 left-4 text-4xl opacity-50 select-none">
                      {msg.icon}
                    </div>
                    <div className="absolute -top-3 right-6 bg-white/80 dark:bg-black/20 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold shadow-sm">
                      رسالة لك ✨
                    </div>
                    <p className="font-arabic text-lg font-bold leading-relaxed whitespace-pre-wrap mt-2 relative z-10 text-center">
                      {msg.text}
                    </p>
                    <div className="mt-6 flex justify-end gap-2 relative z-10">
                       <button 
                         onClick={() => shareAsImage(elementId, msg.text)}
                         className="w-10 h-10 rounded-full bg-white/30 dark:bg-black/20 backdrop-blur-md flex items-center justify-center hover:bg-white/50 transition-colors"
                         data-html2canvas-ignore="true"
                       >
                          <Share2 size={18} />
                        </button>
                    </div>
                  </div>
                )})}
              </div>
            )}

            {activeTab === 'stickers' && (
              <div className="space-y-4">
                {STICKERS.map((group, groupIdx) => {
                  const isExpanded = expandedGroup === groupIdx;
                  return (
                    <div key={groupIdx} className="bg-mid rounded-3xl border border-border overflow-hidden">
                      <button 
                        onClick={() => setExpandedGroup(isExpanded ? null : groupIdx)}
                        className="w-full flex items-center justify-between p-4 text-text hover:bg-hover transition-colors"
                      >
                        <h3 className="font-bold text-lg">{group.group}</h3>
                        {isExpanded ? <ChevronUp size={20} className="text-light" /> : <ChevronDown size={20} className="text-light" />}
                      </button>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-light/30 border-t border-border"
                          >
                            <div className="p-4 grid grid-cols-2 gap-3">
                              {group.items.map((item, idx) => {
                                const elementId = `occasion-sticker-${groupIdx}-${idx}`;
                                return (
                                <div 
                                  key={idx} 
                                  id={elementId}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    shareAsImage(elementId, `${item.text} ${item.emoji}`);
                                  }}
                                  className="bg-mid rounded-2xl p-4 flex flex-col items-center justify-center gap-3 text-center border border-border hover:border-gold transition-colors relative group cursor-pointer shadow-sm active:scale-95"
                                >
                                  <div className={`w-16 h-16 rounded-full ${item.color} text-white text-3xl flex items-center justify-center shadow-inner`}>
                                    {item.emoji}
                                  </div>
                                  <span className="font-bold text-sm text-text leading-tight">
                                    {item.text}
                                  </span>
                                  <div className="absolute top-3 right-3 text-light opacity-60 group-hover:opacity-100 transition-opacity" data-html2canvas-ignore="true">
                                    <Share2 size={16} />
                                  </div>
                                </div>
                              )})}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
