import Figure from '../components/Figure';

const shots = [
  { src: 'leaf/home.png', alt: 'Leaf Scanner home screen with buttons to take a photo or choose one from the gallery' },
  { src: 'leaf/result_english.png', alt: 'Result in English: anthracnose on a mango leaf, with a confidence level and a checklist' },
  { src: 'leaf/result_marathi.png', alt: 'Result in Marathi: rust on a rose leaf, with a confidence level and a checklist' }
];

export default function LeafScreens() {
  return (
    <Figure n={8} caption="Leaf Scanner: home, a result in English and one in Marathi. Screens rendered on a computer with the model’s real answers for sample leaves.">
      <div className="shots">
        {shots.map((s) => (
          <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />
        ))}
      </div>
    </Figure>
  );
}
