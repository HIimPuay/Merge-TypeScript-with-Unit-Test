export function merge(
  c1: number[],
  c2: number[],
  c3: number[]
): number[] {

  const col3 = [...c3].reverse()

  const mergeTwo = (a:number[], b:number[])=>{
    let i=0
    let j=0
    const res:number[]=[]

    while(i<a.length && j<b.length){

      if(a[i]! < b[j]!){
        res.push(a[i]!)
        i++
      }else{
        res.push(b[j]!)
        j++
      }

    }

    while(i<a.length){
      res.push(a[i]!)
      i++
    }

    while(j<b.length){
      res.push(b[j]!)
      j++
    }

    return res
  }

  return mergeTwo(mergeTwo(c1,c2), col3)
}