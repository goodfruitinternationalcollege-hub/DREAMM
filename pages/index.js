import fs from 'fs'
import path from 'path'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
export default function Home({products}){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h1 className="text-3xl font-bold text-[#5b3a29]">DreamSync — Literary beauty & faith shop</h1>
            <p className="mt-3 text-gray-700">Books, e-pamphlets, bible boxes and faith-inspired wears.</p>
          </div>
          <div><img src="/images/hero.jpg" alt="hero" className="rounded-xl" /></div>
        </section>
        <section className="mt-8">
          <h2 className="text-xl font-semibold">Featured</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {products.map(p=> <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      </main>
    </div>
  )
}
export async function getStaticProps(){
  const file = path.join(process.cwd(),'data','products.json');
  const products = JSON.parse(fs.readFileSync(file,'utf8'));
  return { props: { products } }
}
