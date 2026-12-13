import type { Plugin } from "../../types/plugin"

// TODO: временные данные для проверки отображения. Заменить на запрос к API.
export const DEMO_PLUGINS: Plugin[] = [
	{
		id: "1",
		name: "Film Grain 35",
		description:
			"Эмуляция плёночного зерна для кинематографичного вида. Тонкая настройка интенсивности и размера зерна под любой проект.",
		external_url: "https://example.com/film-grain-35",
		price: "1 490 ₽",
		tags: [
			{ id: "1", text: "DaVinci Resolve" },
			{ id: "2", text: "Film & Grain" }
		],
		images: [
			{
				id: "1",
				url: "https://avatars.mds.yandex.net/get-imgs-related/18139118/r2606mZlzkCpETC5YrSlidrme/orig"
			},
			{
				id: "2",
				url: "https://avatars.mds.yandex.net/get-imgs-related/17788081/r2606470yT4eq6gQ5EolgDF25/orig"
			},
			{
				id: "3",
				url: "https://avatars.mds.yandex.net/get-imgs-related/17680775/r2606rzE06BLPX2zybP53mZQO/orig"
			}
		]
	},
	{
		id: "2",
		name: "Fusion Map Route",
		description: "Визуальный редактор маршрутов и связей между нодами в Fusion.",
		external_url: null,
		price: "Бесплатно",
		tags: [
			{ id: "1", text: "DaVinci Resolve" },
			{ id: "3", text: "Fusion" }
		],
		images: [
			{
				id: "4",
				url: "https://avatars.mds.yandex.net/get-imgs-related/20273757/r2606vQuYKerjnP2UQNS4veDz/orig"
			},
			{
				id: "5",
				url: "https://avatars.mds.yandex.net/get-imgs-related/18106031/b02UlhW0ZTUF4MPNZsPw9T6/orig"
			}
		]
	},
	{
		id: "3",
		name: "Editorial Lower Thirds",
		description: "Набор анимированных плашек для имён, титулов и инфографики в Premiere Pro.",
		external_url: "https://example.com/lower-thirds",
		price: "990 ₽",
		tags: [
			{ id: "4", text: "Premiere Pro" },
			{ id: "5", text: "Titles" }
		],
		images: [
			{
				id: "6",
				url: "https://avatars.mds.yandex.net/get-imgs-related/20396196/r2606atLJ20FibZ0bUKGaGHDp/orig"
			}
		]
	},
	{
		id: "4",
		name: "Color Grading Pack",
		description:
			"Готовые LUT и пресеты для цветокоррекции. Создают целостный кинематографичный лук в один клик и экономят часы ручной работы.",
		external_url: "https://example.com/color-grading",
		price: "2 490 ₽",
		tags: [
			{ id: "1", text: "DaVinci Resolve" },
			{ id: "6", text: "Color" }
		],
		images: [
			{
				id: "7",
				url: "https://avatars.mds.yandex.net/get-imgs-related/18686596/r2606ZAKtOgQwEj08KYgpy2xi/orig"
			},
			{
				id: "8",
				url: "https://avatars.mds.yandex.net/get-imgs-related/17940816/r2606D0GZDGZokwlICF3yo4u3/orig"
			}
		]
	},
	{
		id: "5",
		name: "Audio Tools Suite",
		description: "Утилиты для чистки и выравнивания звука.",
		external_url: null,
		price: null,
		tags: [{ id: "7", text: "Audio" }],
		images: []
	},
	{
		id: "6",
		name: "Motion Graphics Kit",
		description:
			"Библиотека готовых элементов моушн-графики: переходы, бейджи, рамки и фоны. Полностью настраиваемые шаблоны для After Effects.",
		external_url: "https://example.com/motion-kit",
		price: "3 200 ₽",
		tags: [
			{ id: "8", text: "After Effects" },
			{ id: "9", text: "Motion" }
		],
		images: [
			{
				id: "9",
				url: "https://avatars.mds.yandex.net/get-imgs-related/18686596/r2606WEpegXGVpldo7rww3qbk/orig"
			},
			{
				id: "10",
				url: "https://avatars.mds.yandex.net/get-imgs-related/15067379/r26068nLYfXvjNCZOvlrydfD1/orig"
			}
		]
	},
	{
		id: "7",
		name: "Camera Tracker",
		description: "Трекинг камеры и интеграция 3D-объектов в живые сцены.",
		external_url: null,
		price: "1 990 ₽",
		tags: [{ id: "8", text: "After Effects" }],
		images: [
			{
				id: "11",
				url: "https://avatars.mds.yandex.net/get-imgs-related/17664783/r2606XRo2Km3r2iEYO3MlDbkG/orig"
			}
		]
	},
	{
		id: "8",
		name: "Text Animator",
		description:
			"Десятки пресетов анимации текста: появление, разлёт, глитч и волновые эффекты. Применяются в два клика и поддерживают кириллицу.",
		external_url: "https://example.com/text-animator",
		price: "1 290 ₽",
		tags: [
			{ id: "4", text: "Premiere Pro" },
			{ id: "5", text: "Titles" }
		],
		images: []
	},
	{
		id: "9",
		name: "Speed Ramp",
		description: "Плавное замедление и ускорение видео.",
		external_url: null,
		price: "Бесплатно",
		tags: [{ id: "4", text: "Premiere Pro" }],
		images: [
			{
				id: "12",
				url: "https://avatars.mds.yandex.net/get-imgs-related/17940816/r2606yT2ttT17Gx8wXDcIC3CV/orig"
			}
		]
	},
	{
		id: "10",
		name: "HDR Toolbox",
		description:
			"Инструменты для работы с HDR-материалом: тональная компрессия, карты света и экспорт в Dolby Vision. Подходит для рекламных и кино-проектов.",
		external_url: "https://example.com/hdr-toolbox",
		price: "4 500 ₽",
		tags: [
			{ id: "1", text: "DaVinci Resolve" },
			{ id: "6", text: "Color" }
		],
		images: [
			{
				id: "13",
				url: "https://avatars.mds.yandex.net/get-imgs-related/18104263/r2606Bue28xpuRx2lhdEM3gle/orig"
			},
			{
				id: "14",
				url: "https://avatars.mds.yandex.net/get-imgs-related/18105538/r2606i8BEp7PdYKvFusZQZdqa/orig"
			}
		]
	},
	{
		id: "11",
		name: "Template Gallery",
		description: "Коллекция готовых проектов для быстрого старта.",
		external_url: "https://example.com/templates",
		price: "790 ₽",
		tags: [{ id: "9", text: "Motion" }],
		images: [
			{
				id: "15",
				url: "https://avatars.mds.yandex.net/get-imgs-related/18118178/b02lp5RSh7UbSp01Y9nQ6vs/orig"
			}
		]
	},
	{
		id: "12",
		name: "Render Optimizer",
		description:
			"Ускоряет финальный рендер за счёт умного переиспользования кеша и анализа сцен. Экономит до 40% времени на экспорте.",
		external_url: null,
		price: null,
		tags: [{ id: "10", text: "Utility" }],
		images: []
	}
]
