import { GardenDirectory } from '@/components/GardenDirectory'
import { ArrowRight, BookOpen, Clock, Forward } from '@/components/ui/icons'
import { GallerySlider } from '@/components/ui/GallerySlider'
import { LazyImage } from '@/components/ui/LazyImage'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { organization } from '@/data/organization'
import { englishProgram } from '@/data/programs'
import { teamMembers } from '@/data/team'
import { T } from '@/components/ui/T'
import { SiteImage } from '@/components/ui/SiteImage'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <div className={styles.home}>
      <div className={styles.board}>
        <div className={styles.start}>
          <div className={styles.welcome}>
            <section className={styles.hero} aria-labelledby="sun-heading">
              <div className={styles.intro}>
                <p className={styles.location}><T>Детский образовательный центр</T></p>
                <h1 id="sun-heading">Английский<br />с детства</h1>
                <p className={styles.lead}><T>Первые слова в играх, песнях и разговорах.</T></p>
                <a className={styles.heroLink} href={organization.phoneHref} aria-label="Записаться на экскурсию">
                  <span className={styles.roundArrow}><Forward /></span><span><T>На экскурсию</T></span>
                </a>
              </div>
              <div className={styles.stars} aria-hidden="true"><i>★</i><i>★</i><i>★</i></div>
              <SiteImage sizes="(max-width: 800px) 54vw, 430px" className={styles.heroArt} src="/assets/images/sun-lilia-girl.webp" alt="Девочка с сиреневым рюкзаком машет рукой" fetchPriority="high" />
            </section>
            <div className={styles.facts}>
              <div><span><BookOpen /></span><strong>{englishProgram.age}</strong><small><T>Возраст участников</T></small></div>
              <div><span><Clock /></span><strong>{englishProgram.hours}</strong><small><T>Английский для начинающих</T></small></div>
            </div>
            <TransitionLink className={styles.game} href="/games">
              <span className={styles.gamePortrait} aria-hidden="true">
                <SiteImage sizes="(max-width: 840px) 84px, 134px" src="/assets/images/garden/game-dino.webp" alt="" />
              </span>
              <span><strong>Игровая комната</strong><small><T>Счёт, английский, парные картинки и загадки</T></small></span>
              <span className={styles.tileArrow}><ArrowRight /></span>
            </TransitionLink>
          </div>
          <GardenDirectory />
        </div>

        <section className={styles.program} aria-labelledby="program-heading">
          <LazyImage src={englishProgram.image} alt="Дети на занятии английским" className={styles.programPhoto} sizes="(max-width: 1024px) 100vw, (max-width: 1380px) 44vw, 584px" />
          <div className={styles.programCopy}>
            <h2 id="program-heading">Первые слова<br />по-английски</h2>
            <p><T>От «Hello!» до рассказа о своей семье. На занятиях дети разыгрывают диалоги, считают игрушки и запоминают новые слова в песнях.</T></p>
            <ul className={styles.tags}><li>{englishProgram.age}</li><li>{englishProgram.duration}</li><li>{englishProgram.hours}</li></ul>
            <TransitionLink className={styles.cta} href="/programs"><T>Посмотреть программу</T> <ArrowRight /></TransitionLink>
          </div>
        </section>

        <section id="day" className={styles.day} aria-labelledby="day-heading">
          <div className={styles.sectionTitle}><h2 id="day-heading"><T>Один день в центре</T></h2><p><T>Что происходит между утренним «Hello!» и встречей с родителями?</T></p></div>
          <GallerySlider />
        </section>

        <section className={styles.team} aria-labelledby="team-heading">
          <div className={styles.sectionTitle}><h2 id="team-heading"><T>Кто рядом с детьми</T></h2><TransitionLink className={styles.textLink} href="/team"><T>О команде</T> <ArrowRight /></TransitionLink></div>
          <div className={styles.people}>
            {teamMembers.map(member => (
              <div key={member.id}>
                <LazyImage src={member.image} alt={member.name} className={styles.portrait} sizes="(max-width: 720px) 44vw, 22vw" />
                <h3>{member.name}</h3><p>{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.visit}>
          <div><h2><T>Зайдёте в гости?</T></h2><p>{organization.address}<br />{organization.schedule.days}, {organization.schedule.time}.</p></div>
          <div className={styles.actions}><a className={styles.cta} href={organization.phoneHref}>{organization.phone} <ArrowRight /></a><TransitionLink className={styles.textLink} href="/visit"><T>Подготовиться к экскурсии</T></TransitionLink></div>
        </section>
      </div>
    </div>
  )
}
