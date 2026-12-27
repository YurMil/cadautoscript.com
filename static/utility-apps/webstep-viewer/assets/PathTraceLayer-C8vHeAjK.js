import{ds as Ae,dt as J,du as D,dv as qe,dw as V,dx as et,dy as wr,dz as mt,dA as Sr,dB as L,dC as tt,dD as Xt,dE as _r,dF as Qt,dG as He,dH as Ir,dI as Rr,dJ as W,dK as $e,dL as Mr,dM as Cr,dN as Ar,dO as Fr,dP as Pr,dQ as Dr,cZ as Kt,aB as Er,dR as ue,dS as pt,aD as ie,dT as Zt,ay as q,dU as Re,c$ as kr,dV as Jt,dW as er,dX as We,dY as xe,dZ as Fe,dr as ye,aA as tr,d_ as ne,d8 as ae,d$ as re,e0 as ce,e1 as fe,e2 as Or,e3 as zr,e4 as Nr,d2 as rr,d0 as Br,e5 as Hr,e6 as Wr,d3 as he,e7 as Lr,e8 as ar,e9 as ir,ea as Ur,eb as Vr,ec as Gr,cY as sr,ed as qr,ee as $r,ab as jr,ef as Yr,eg as gt,dd as Xr,e as Qr,d4 as vt,u as se,b as Y,eh as X,ei as je,w as Kr,ej as Zr,de as Jr,df as ea,bF as ta,bm as ra,ek as aa,d7 as ia,d9 as sa,el as or,em as xt,en as bt,eo as oa,ak as it,bL as na,ax as la,d5 as ca,ep as ua,eq as fa}from"./index-C2jRIYBv.js";import{b as ha,d as da}from"./PhotorealStage-BLpbIYg3.js";function ma(a){switch(a){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function pa(a){switch(a){case 1:return He;case 2:return Qt;case 3:return L;case 4:return L}}function yt(a){switch(a){case 1:return _r;case 2:return Xt;case 3:return tt;case 4:return tt}}class nr extends J{constructor(){super(),this.minFilter=D,this.magFilter=D,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){const t=this.overrideItemSize,r=e.itemSize,s=e.count;if(t!==null){if(r*s%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=s*r/t}const o=e.itemSize,i=e.count,l=e.normalized,c=e.array.constructor,h=c.BYTES_PER_ELEMENT;let d=this._forcedType,u=o;if(d===null)switch(c){case Float32Array:d=V;break;case Uint8Array:case Uint16Array:case Uint32Array:d=Ae;break;case Int8Array:case Int16Array:case Int32Array:d=qe;break}let n,x,m,p,f=ma(o);switch(d){case V:m=1,x=pa(o),l&&h===1?(p=c,f+="8",c===Uint8Array?n=et:(n=mt,f+="_SNORM")):(p=Float32Array,f+="32F",n=V);break;case qe:f+=h*8+"I",m=l?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,x=yt(o),h===1?(p=Int8Array,n=mt):h===2?(p=Int16Array,n=Sr):(p=Int32Array,n=qe);break;case Ae:f+=h*8+"UI",m=l?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,x=yt(o),h===1?(p=Uint8Array,n=et):h===2?(p=Uint16Array,n=wr):(p=Uint32Array,n=Ae);break}u===3&&(x===L||x===tt)&&(u=4);const g=Math.ceil(Math.sqrt(i))||1,v=u*g*g,b=new p(v),w=e.normalized;e.normalized=!1;for(let C=0;C<i;C++){const N=u*C;b[N]=e.getX(C)/m,o>=2&&(b[N+1]=e.getY(C)/m),o>=3&&(b[N+2]=e.getZ(C)/m,u===4&&(b[N+3]=1)),o>=4&&(b[N+3]=e.getW(C)/m)}e.normalized=w,this.internalFormat=f,this.format=x,this.type=n,this.image.width=g,this.image.height=g,this.image.data=b,this.needsUpdate=!0,this.dispose(),e.itemSize=r,e.count=s}}class lr extends nr{constructor(){super(),this._forcedType=Ae}}class cr extends nr{constructor(){super(),this._forcedType=V}}class ga{constructor(){this.index=new lr,this.position=new cr,this.bvhBounds=new J,this.bvhContents=new J,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){const{geometry:t}=e;if(xa(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){const r=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==r.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{const s=Ir(Rr(t));this._cachedIndexAttr=new W(s,1,!1)}va(t,r,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){const{index:e,position:t,bvhBounds:r,bvhContents:s}=this;e&&e.dispose(),t&&t.dispose(),r&&r.dispose(),s&&s.dispose()}}function va(a,e,t){const r=t.array,s=a.index?a.index.array:null;for(let o=0,i=e.length;o<i;o++){const l=3*o,c=3*e[o];for(let h=0;h<3;h++)r[l+h]=s?s[c+h]:c+h}}function xa(a,e,t){const r=a._roots;if(r.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");const s=r[0],o=new Uint16Array(s),i=new Uint32Array(s),l=new Float32Array(s),c=s.byteLength/$e,h=2*Math.ceil(Math.sqrt(c/2)),d=new Float32Array(4*h*h),u=Math.ceil(Math.sqrt(c)),n=new Uint32Array(2*u*u);for(let x=0;x<c;x++){const m=x*$e/4,p=m*2,f=Dr(m);for(let g=0;g<3;g++)d[8*x+0+g]=l[f+0+g],d[8*x+4+g]=l[f+3+g];if(Mr(p,o)){const g=Cr(p,o),v=Ar(m,i),b=4294901760|g;n[x*2+0]=b,n[x*2+1]=v}else{const g=4*Fr(m,i)/$e,v=Pr(m,i);n[x*2+0]=v,n[x*2+1]=g}}e.image.data=d,e.image.width=h,e.image.height=h,e.format=L,e.type=V,e.internalFormat="RGBA32F",e.minFilter=D,e.magFilter=D,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=n,t.image.width=u,t.image.height=u,t.format=Xt,t.type=Ae,t.internalFormat="RG32UI",t.minFilter=D,t.magFilter=D,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}const ba=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`,ya=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`,Ta=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`,wa=new Er(-1,1,1,-1,0,1);class Sa extends ue{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}}const _a=new Sa;class be{constructor(e){this._mesh=new Kt(_a,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,wa)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}function ur(a,e,t=0){if(a.isInterleavedBufferAttribute){const r=a.itemSize;for(let s=0,o=a.count;s<o;s++){const i=s+t;e.setX(i,a.getX(s)),r>=2&&e.setY(i,a.getY(s)),r>=3&&e.setZ(i,a.getZ(s)),r>=4&&e.setW(i,a.getW(s))}}else{const r=e.array,s=r.constructor,o=r.BYTES_PER_ELEMENT*a.itemSize*t;new s(r.buffer,o,a.array.length).set(a.array)}}function Ce(a,e=null){const t=a.array.constructor,r=a.normalized,s=a.itemSize,o=e===null?a.count:e;return new W(new t(s*o),s,r)}function Ie(a,e){if(!a&&!e)return!0;if(!!a!=!!e)return!1;const t=a.count===e.count,r=a.normalized===e.normalized,s=a.array.constructor===e.array.constructor,o=a.itemSize===e.itemSize;return!(!t||!r||!s||!o)}function Ia(a){const e=a[0].index!==null,t=new Set(Object.keys(a[0].attributes));if(!a[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let r=0;r<a.length;++r){const s=a[r];let o=0;if(e!==(s.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(const i in s.attributes){if(!t.has(i))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.');o++}if(o!==t.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function Ra(a){let e=0;for(let t=0,r=a.length;t<r;t++)e+=a[t].getIndex().count;return e}function Ma(a){let e=0;for(let t=0,r=a.length;t<r;t++)e+=a[t].getAttribute("position").count;return e}function Ca(a,e,t){a.index&&a.index.count!==e&&a.setIndex(null);const r=a.attributes;for(const s in r)r[s].count!==t&&a.deleteAttribute(s)}function Aa(a,e={},t=new ue){const{useGroups:r=!1,forceUpdate:s=!1,skipAssigningAttributes:o=[],overwriteIndex:i=!0}=e;Ia(a);const l=a[0].index!==null,c=l?Ra(a):-1,h=Ma(a);if(Ca(t,c,h),r){let u=0;for(let n=0,x=a.length;n<x;n++){const m=a[n];let p;l?p=m.getIndex().count:p=m.getAttribute("position").count,t.addGroup(u,p,n),u+=p}}if(l){let u=!1;if(t.index||(t.setIndex(new W(new Uint32Array(c),1,!1)),u=!0),u||i){let n=0,x=0;const m=t.getIndex();for(let p=0,f=a.length;p<f;p++){const g=a[p],v=g.getIndex();if(!(!s&&!u&&o[p]))for(let w=0;w<v.count;++w)m.setX(n+w,v.getX(w)+x);n+=v.count,x+=g.getAttribute("position").count}}}const d=Object.keys(a[0].attributes);for(let u=0,n=d.length;u<n;u++){let x=!1;const m=d[u];if(!t.getAttribute(m)){const g=a[0].getAttribute(m);t.setAttribute(m,Ce(g,h)),x=!0}let p=0;const f=t.getAttribute(m);for(let g=0,v=a.length;g<v;g++){const b=a[g],w=!s&&!x&&o[g],C=b.getAttribute(m);w||ur(C,f,p),p+=C.count}}}function Fa(a,e,t){const r=a.index,o=a.attributes.position.count,i=r?r.count:o;let l=a.groups;l.length===0&&(l=[{count:i,start:0,materialIndex:0}]);let c=a.getAttribute("materialIndex");if(!c||c.count!==o){let d;t.length<=255?d=new Uint8Array(o):d=new Uint16Array(o),c=new W(d,1,!1),a.deleteAttribute("materialIndex"),a.setAttribute("materialIndex",c)}const h=c.array;for(let d=0;d<l.length;d++){const u=l[d],n=u.start,x=u.count,m=Math.min(x,i-n),p=Array.isArray(e)?e[u.materialIndex]:e,f=t.indexOf(p);for(let g=0;g<m;g++){let v=n+g;r&&(v=r.getX(v)),h[v]=f}}}function Pa(a,e){if(!a.index){const t=a.attributes.position.count,r=new Array(t);for(let s=0;s<t;s++)r[s]=s;a.setIndex(r)}if(!a.attributes.normal&&e&&e.includes("normal")&&a.computeVertexNormals(),!a.attributes.uv&&e&&e.includes("uv")){const t=a.attributes.position.count;a.setAttribute("uv",new W(new Float32Array(t*2),2,!1))}if(!a.attributes.uv2&&e&&e.includes("uv2")){const t=a.attributes.position.count;a.setAttribute("uv2",new W(new Float32Array(t*2),2,!1))}if(!a.attributes.tangent&&e&&e.includes("tangent"))if(a.attributes.uv&&a.attributes.normal)a.computeTangents();else{const t=a.attributes.position.count;a.setAttribute("tangent",new W(new Float32Array(t*4),4,!1))}if(!a.attributes.color&&e&&e.includes("color")){const t=a.attributes.position.count,r=new Float32Array(t*4);r.fill(1),a.setAttribute("color",new W(r,4))}}function st(a){let e=0;if(a.byteLength!==0){const t=new Uint8Array(a);for(let r=0;r<a.byteLength;r++){const s=t[r];e=(e<<5)-e+s,e|=0}}return e}function Tt(a){let e=a.uuid;const t=Object.values(a.attributes);a.index&&(t.push(a.index),e+=`index|${a.index.version}`);const r=Object.keys(t).sort();for(const s of r){const o=t[s];e+=`${s}_${o.version}|`}return e}function wt(a){const e=a.skeleton;return e?(e.boneTexture||e.computeBoneTexture(),`${st(e.boneTexture.image.data.buffer)}_${e.boneTexture.uuid}`):null}class Da{constructor(e=null){this.matrixWorld=new ie,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){const t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=Tt(t),this.primitiveCount=r,this.skeletonHash=wt(e)}didChange(e){const t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===Tt(t)&&this.skeletonHash===wt(e)&&this.primitiveCount===r)}}const me=new q,pe=new q,ge=new q,St=new Re,Ee=new q,Ye=new q,_t=new Re,It=new Re,ke=new ie,Rt=new ie;function Mt(a,e,t){const r=a.skeleton,s=a.geometry,o=r.bones,i=r.boneInverses;_t.fromBufferAttribute(s.attributes.skinIndex,e),It.fromBufferAttribute(s.attributes.skinWeight,e),ke.elements.fill(0);for(let l=0;l<4;l++){const c=It.getComponent(l);if(c!==0){const h=_t.getComponent(l);Rt.multiplyMatrices(o[h].matrixWorld,i[h]),Ea(ke,Rt,c)}}return ke.multiply(a.bindMatrix).premultiply(a.bindMatrixInverse),t.transformDirection(ke),t}function Xe(a,e,t,r,s){Ee.set(0,0,0);for(let o=0,i=a.length;o<i;o++){const l=e[o],c=a[o];l!==0&&(Ye.fromBufferAttribute(c,r),t?Ee.addScaledVector(Ye,l):Ee.addScaledVector(Ye.sub(s),l))}s.add(Ee)}function Ea(a,e,t){const r=a.elements,s=e.elements;for(let o=0,i=s.length;o<i;o++)r[o]+=s[o]*t}function ka(a){const{index:e,attributes:t}=a;if(e)for(let r=0,s=e.count;r<s;r+=3){const o=e.getX(r),i=e.getX(r+2);e.setX(r,i),e.setX(r+2,o)}else for(const r in t){const s=t[r],o=s.itemSize;for(let i=0,l=s.count;i<l;i+=3)for(let c=0;c<o;c++){const h=s.getComponent(i,c),d=s.getComponent(i+2,c);s.setComponent(i,c,d),s.setComponent(i+2,c,h)}}return a}function Oa(a,e={},t=new ue){e={applyWorldTransforms:!0,attributes:[],...e};const r=a.geometry,s=e.applyWorldTransforms,o=e.attributes.includes("normal"),i=e.attributes.includes("tangent"),l=r.attributes,c=t.attributes;for(const v in t.attributes)(!e.attributes.includes(v)||!(v in r.attributes))&&t.deleteAttribute(v);!t.index&&r.index&&(t.index=r.index.clone()),c.position||t.setAttribute("position",Ce(l.position)),o&&!c.normal&&l.normal&&t.setAttribute("normal",Ce(l.normal)),i&&!c.tangent&&l.tangent&&t.setAttribute("tangent",Ce(l.tangent)),Ie(r.index,t.index),Ie(l.position,c.position),o&&Ie(l.normal,c.normal),i&&Ie(l.tangent,c.tangent);const h=l.position,d=o?l.normal:null,u=i?l.tangent:null,n=r.morphAttributes.position,x=r.morphAttributes.normal,m=r.morphAttributes.tangent,p=r.morphTargetsRelative,f=a.morphTargetInfluences,g=new Zt;g.getNormalMatrix(a.matrixWorld),r.index&&t.index.array.set(r.index.array);for(let v=0,b=l.position.count;v<b;v++)me.fromBufferAttribute(h,v),d&&pe.fromBufferAttribute(d,v),u&&(St.fromBufferAttribute(u,v),ge.fromBufferAttribute(u,v)),f&&(n&&Xe(n,f,p,v,me),x&&Xe(x,f,p,v,pe),m&&Xe(m,f,p,v,ge)),a.isSkinnedMesh&&(a.applyBoneTransform(v,me),d&&Mt(a,v,pe),u&&Mt(a,v,ge)),s&&me.applyMatrix4(a.matrixWorld),c.position.setXYZ(v,me.x,me.y,me.z),d&&(s&&pe.applyNormalMatrix(g),c.normal.setXYZ(v,pe.x,pe.y,pe.z)),u&&(s&&ge.transformDirection(a.matrixWorld),c.tangent.setXYZW(v,ge.x,ge.y,ge.z,St.w));for(const v in e.attributes){const b=e.attributes[v];b==="position"||b==="tangent"||b==="normal"||!(b in l)||(c[b]||t.setAttribute(b,Ce(l[b])),Ie(l[b],c[b]),ur(l[b],c[b]))}return a.matrixWorld.determinant()<0&&ka(t),t}class za extends ue{constructor(){super(),this.version=0,this.hash=null,this._diff=new Da}isCompatible(e,t){const r=e.geometry;for(let s=0;s<t.length;s++){const o=t[s],i=r.attributes[o],l=this.attributes[o];if(i&&!Ie(i,l))return!1}return!0}updateFrom(e,t){const r=this._diff;return r.didChange(e)?(Oa(e,t,this),r.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}}const rt=0,fr=1,hr=2;function Na(a,e){for(let t=0,r=a.length;t<r;t++)a[t].traverseVisible(o=>{o.isMesh&&e(o)})}function Ba(a){const e=[];for(let t=0,r=a.length;t<r;t++){const s=a[t];Array.isArray(s.material)?e.push(...s.material):e.push(s.material)}return e}function Ha(a,e,t){if(a.length===0){e.setIndex(null);const r=e.attributes;for(const s in r)e.deleteAttribute(s);for(const s in t.attributes)e.setAttribute(t.attributes[s],new W(new Float32Array(0),4,!1))}else Aa(a,t,e);for(const r in e.attributes)e.attributes[r].needsUpdate=!0}class Wa{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){const e=new kr,t=new ue;t.setAttribute("position",new W(new Float32Array(9),3)),this._dummyMesh=new Kt(t,e)}return this._dummyMesh}_getMeshes(){const e=[];return Na(this.objects,t=>{e.push(t)}),e.sort((t,r)=>t.uuid>r.uuid?1:t.uuid<r.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){const{_intermediateGeometry:e}=this,t=this._getMeshes(),r=new Set(e.keys()),s={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let o=0,i=t.length;o<i;o++){const l=t[o],c=l.uuid;r.delete(c);let h=e.get(c);(!h||!h.isCompatible(l,this.attributes))&&(h&&h.dispose(),h=new za,e.set(c,h)),h.updateFrom(l,s)&&this.generateMissingAttributes&&Pa(h,this.attributes)}r.forEach(o=>{e.delete(o)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new ue){const{useGroups:t,overwriteIndex:r,_intermediateGeometry:s,_geometryMergeSets:o}=this,i=this._getMeshes(),l=[],c=[],h=o.get(e)||[];this._updateIntermediateGeometries();let d=!1;i.length!==h.length&&(d=!0);for(let n=0,x=i.length;n<x;n++){const m=i[n],p=s.get(m.uuid);c.push(p);const f=h[n];!f||f.uuid!==p.uuid?(l.push(!1),d=!0):f.version!==p.version?l.push(!1):l.push(!0)}Ha(c,e,{useGroups:t,forceUpdate:d,skipAssigningAttributes:l,overwriteIndex:r}),d&&e.dispose(),o.set(e,c.map(n=>({version:n.version,uuid:n.uuid})));let u=rt;return d?u=hr:l.includes(!1)&&(u=fr),{changeType:u,materials:Ba(i),geometry:e}}}function La(a){const e=new Set;for(let t=0,r=a.length;t<r;t++){const s=a[t];for(const o in s){const i=s[o];i&&i.isTexture&&e.add(i)}}return Array.from(e)}function Ua(a){const e=[],t=new Set;for(let s=0,o=a.length;s<o;s++)a[s].traverse(i=>{i.visible&&(i.isRectAreaLight||i.isSpotLight||i.isPointLight||i.isDirectionalLight)&&(e.push(i),i.iesMap&&t.add(i.iesMap))});const r=Array.from(t).sort((s,o)=>s.uuid<o.uuid?1:s.uuid>o.uuid?-1:0);return{lights:e,iesTextures:r}}class Va{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new ue,this.staticGeometryGenerator=new Wa(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;const t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){const{staticGeometryGenerator:t,geometry:r,attributes:s}=this,o=t.objects;t.attributes=s,o.forEach(u=>{u.traverse(n=>{n.isSkinnedMesh&&n.skeleton&&n.skeleton.update()})});const i=t.generate(r),l=i.materials,c=La(l),{lights:h,iesTextures:d}=Ua(o);if(i.changeType!==rt&&Fa(r,l,l),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(i.changeType===hr){const u={strategy:Jt,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(r,u):this.bvh=new er(r,u)}else i.changeType===fr&&this.bvh.refit()}return{bvhChanged:i.changeType!==rt,bvh:this.bvh,lights:h,iesTextures:d,geometry:r,materials:l,textures:c,objects:o}}}class Le extends We{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(const t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(r){this.uniforms[t].value=r}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}}class Ga extends Le{constructor(e){super({blending:xe,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				uniform float opacity;

				uniform sampler2D target1;
				uniform sampler2D target2;

				varying vec2 vUv;

				void main() {

					vec4 color1 = texture2D( target1, vUv );
					vec4 color2 = texture2D( target2, vUv );

					float invOpacity = 1.0 - opacity;
					float totalAlpha = color1.a * invOpacity + color2.a * opacity;

					if ( color1.a != 0.0 || color2.a != 0.0 ) {

						gl_FragColor.rgb = color1.rgb * ( invOpacity * color1.a / totalAlpha ) + color2.rgb * ( opacity * color2.a / totalAlpha );
						gl_FragColor.a = totalAlpha;

					} else {

						gl_FragColor = vec4( 0.0 );

					}

				}`}),this.setValues(e)}}function Oe(a=1){let e="uint";return a>1&&(e="uvec"+a),`
		${e} sobolReverseBits( ${e} x ) {

			x = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );
			x = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );
			x = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );
			x = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );
			return ( ( x >> 16 ) | ( x << 16 ) );

		}

		${e} sobolHashCombine( uint seed, ${e} v ) {

			return seed ^ ( v + ${e}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}

		${e} sobolLaineKarrasPermutation( ${e} x, ${e} seed ) {

			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}

		${e} nestedUniformScrambleBase2( ${e} x, ${e} seed ) {

			x = sobolLaineKarrasPermutation( x, seed );
			x = sobolReverseBits( x );
			return x;

		}
	`}function ze(a=1){let e="uint",t="float",r="",s=".r",o="1u";return a>1&&(e="uvec"+a,t="vec"+a,r=a+"",a===2?(s=".rg",o="uvec2( 1u, 2u )"):a===3?(s=".rgb",o="uvec3( 1u, 2u, 3u )"):(s="",o="uvec4( 1u, 2u, 3u, 4u )")),`

		${t} sobol${r}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${t} sobol_pt = sobolGetTexturePoint( shuffled_index )${s};
			${e} result = ${e}( sobol_pt * 16777216.0 );

			${e} seed2 = sobolHashCombine( seed, ${o} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${t}( result >> 8 );

		}
	`}const dr=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${Oe(1)}
	${Oe(2)}
	${Oe(3)}
	${Oe(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,qa=`

	const uint SOBOL_DIRECTIONS_1[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const uint SOBOL_DIRECTIONS_2[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const uint SOBOL_DIRECTIONS_3[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const uint SOBOL_DIRECTIONS_4[ 32 ] = uint[ 32 ](
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

	uint getMaskedSobol( uint index, uint directions[ 32 ] ) {

		uint X = 0u;
		for ( int bit = 0; bit < 32; bit ++ ) {

			uint mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}

	vec4 generateSobolPoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			return vec4( 0.0 );

		}

		// NOTE: this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		uint x = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		uint y = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		uint z = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		uint w = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( x, y, z, w ) * SOBOL_FACTOR;

	}

`,$a=`

	// Seeds
	uniform sampler2D sobolTexture;
	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;

	uint sobolGetSeed( uint bounce, uint effect ) {

		return sobolHash(
			sobolHashCombine(
				sobolHashCombine(
					sobolHash( bounce ),
					sobolPixelIndex
				),
				effect
			)
		);

	}

	vec4 sobolGetTexturePoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			index = index % SOBOL_MAX_POINTS;

		}

		uvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );
		uint y = index / dim.x;
		uint x = index - y * dim.x;
		vec2 uv = vec2( x, y ) / vec2( dim );
		return texture( sobolTexture, uv );

	}

	${ze(1)}
	${ze(2)}
	${ze(3)}
	${ze(4)}

`;class ja extends Le{constructor(){super({blending:xe,uniforms:{resolution:{value:new ye}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${dr}
				${qa}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}}class Ya{generate(e,t=256){const r=new Fe(t,t,{type:V,format:L,minFilter:D,magFilter:D,generateMipmaps:!1}),s=e.getRenderTarget();e.setRenderTarget(r);const o=new be(new ja);return o.material.resolution.set(t,t),o.render(e),e.setRenderTarget(s),o.dispose(),r}}class Xa extends tr{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}}class Qa{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Xa?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}}function Qe(a){const e=new Uint16Array(a.length);for(let t=0,r=a.length;t<r;++t)e[t]=ne.toHalfFloat(a[t]);return e}function Ct(a,e,t=0,r=a.length){let s=t,o=t+r-1;for(;s<o;){const i=s+o>>1;a[i]<e?s=i+1:o=i}return s-t}function Ka(a,e,t){return .2126*a+.7152*e+.0722*t}function Za(a,e=ae){const t=a.clone();t.source=new Or({...t.image});const{width:r,height:s,data:o}=t.image;let i=o;if(t.type!==e){e===ae?i=new Uint16Array(o.length):i=new Float32Array(o.length);let l;o instanceof Int8Array||o instanceof Int16Array||o instanceof Int32Array?l=2**(8*o.BYTES_PER_ELEMENT-1)-1:l=2**(8*o.BYTES_PER_ELEMENT)-1;for(let c=0,h=o.length;c<h;c++){let d=o[c];t.type===ae&&(d=ne.fromHalfFloat(o[c])),t.type!==V&&t.type!==ae&&(d/=l),e===ae&&(i[c]=ne.toHalfFloat(d))}t.image.data=i,t.type=e}if(t.flipY){const l=i;i=i.slice();for(let c=0;c<s;c++)for(let h=0;h<r;h++){const d=s-c-1,u=4*(c*r+h),n=4*(d*r+h);i[n+0]=l[u+0],i[n+1]=l[u+1],i[n+2]=l[u+2],i[n+3]=l[u+3]}t.flipY=!1,t.image.data=i}return t}class Ja{constructor(){const e=new J(Qe(new Float32Array([0,0,0,0])),1,1);e.type=ae,e.format=L,e.minFilter=re,e.magFilter=re,e.wrapS=ce,e.wrapT=ce,e.generateMipmaps=!1,e.needsUpdate=!0;const t=new J(Qe(new Float32Array([0,1])),1,2);t.type=ae,t.format=He,t.minFilter=re,t.magFilter=re,t.generateMipmaps=!1,t.needsUpdate=!0;const r=new J(Qe(new Float32Array([0,0,1,1])),2,2);r.type=ae,r.format=He,r.minFilter=re,r.magFilter=re,r.generateMipmaps=!1,r.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=r,this.totalSum=0}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){const t=Za(e);t.wrapS=ce,t.wrapT=fe;const{width:r,height:s,data:o}=t.image,i=new Float32Array(r*s),l=new Float32Array(r*s),c=new Float32Array(s),h=new Float32Array(s);let d=0,u=0;for(let f=0;f<s;f++){let g=0;for(let v=0;v<r;v++){const b=f*r+v,w=ne.fromHalfFloat(o[4*b+0]),C=ne.fromHalfFloat(o[4*b+1]),N=ne.fromHalfFloat(o[4*b+2]),y=Ka(w,C,N);g+=y,d+=y,i[b]=y,l[b]=g}if(g!==0)for(let v=f*r,b=f*r+r;v<b;v++)i[v]/=g,l[v]/=g;u+=g,c[f]=g,h[f]=u}if(u!==0)for(let f=0,g=c.length;f<g;f++)c[f]/=u,h[f]/=u;const n=new Uint16Array(s),x=new Uint16Array(r*s);for(let f=0;f<s;f++){const g=(f+1)/s,v=Ct(h,g);n[f]=ne.toHalfFloat((v+.5)/s)}for(let f=0;f<s;f++)for(let g=0;g<r;g++){const v=f*r+g,b=(g+1)/r,w=Ct(l,b,f*r,r);x[v]=ne.toHalfFloat((w+.5)/r)}this.dispose();const{marginalWeights:m,conditionalWeights:p}=this;m.image={width:s,height:1,data:n},m.needsUpdate=!0,p.image={width:r,height:s,data:x},p.needsUpdate=!0,this.totalSum=d,this.map=t}}const Ke=6,ei=0,ti=1,ri=2,ai=3,ii=4,te=new q,K=new q,At=new ie,we=new zr,Ft=new q,Se=new q,si=new q(0,1,0);class oi{constructor(){const e=new J(new Float32Array(4),1,1);e.format=L,e.type=V,e.wrapS=fe,e.wrapT=fe,e.generateMipmaps=!1,e.minFilter=D,e.magFilter=D,this.tex=e,this.count=0}updateFrom(e,t=[]){const r=this.tex,s=Math.max(e.length*Ke,1),o=Math.ceil(Math.sqrt(s));r.image.width!==o&&(r.dispose(),r.image.data=new Float32Array(o*o*4),r.image.width=o,r.image.height=o);const i=r.image.data;for(let c=0,h=e.length;c<h;c++){const d=e[c],u=c*Ke*4;let n=0;for(let m=0;m<Ke*4;m++)i[u+m]=0;d.getWorldPosition(K),i[u+n++]=K.x,i[u+n++]=K.y,i[u+n++]=K.z;let x=ei;if(d.isRectAreaLight&&d.isCircular?x=ti:d.isSpotLight?x=ri:d.isDirectionalLight?x=ai:d.isPointLight&&(x=ii),i[u+n++]=x,i[u+n++]=d.color.r,i[u+n++]=d.color.g,i[u+n++]=d.color.b,i[u+n++]=d.intensity,d.getWorldQuaternion(we),d.isRectAreaLight)te.set(d.width,0,0).applyQuaternion(we),i[u+n++]=te.x,i[u+n++]=te.y,i[u+n++]=te.z,n++,K.set(0,d.height,0).applyQuaternion(we),i[u+n++]=K.x,i[u+n++]=K.y,i[u+n++]=K.z,i[u+n++]=te.cross(K).length()*(d.isCircular?Math.PI/4:1);else if(d.isSpotLight){const m=d.radius||0;Ft.setFromMatrixPosition(d.matrixWorld),Se.setFromMatrixPosition(d.target.matrixWorld),At.lookAt(Ft,Se,si),we.setFromRotationMatrix(At),te.set(1,0,0).applyQuaternion(we),i[u+n++]=te.x,i[u+n++]=te.y,i[u+n++]=te.z,n++,K.set(0,1,0).applyQuaternion(we),i[u+n++]=K.x,i[u+n++]=K.y,i[u+n++]=K.z,i[u+n++]=Math.PI*m*m,i[u+n++]=m,i[u+n++]=d.decay,i[u+n++]=d.distance,i[u+n++]=Math.cos(d.angle),i[u+n++]=Math.cos(d.angle*(1-d.penumbra)),i[u+n++]=d.iesMap?t.indexOf(d.iesMap):-1}else if(d.isPointLight){const m=te.setFromMatrixPosition(d.matrixWorld);i[u+n++]=m.x,i[u+n++]=m.y,i[u+n++]=m.z,n++,n+=4,n+=1,i[u+n++]=d.decay,i[u+n++]=d.distance}else if(d.isDirectionalLight){const m=te.setFromMatrixPosition(d.matrixWorld),p=K.setFromMatrixPosition(d.target.matrixWorld);Se.subVectors(m,p).normalize(),i[u+n++]=Se.x,i[u+n++]=Se.y,i[u+n++]=Se.z}}this.count=e.length;const l=st(i.buffer);return this.hash!==l?(this.hash=l,r.needsUpdate=!0,!0):!1}}function Pt(a,e,t,r,s){if(e>r)throw new Error;const o=a.length/e,i=a.constructor.BYTES_PER_ELEMENT*8;let l=1;switch(a.constructor){case Uint8Array:case Uint16Array:case Uint32Array:l=2**i-1;break;case Int8Array:case Int16Array:case Int32Array:l=2**(i-1)-1;break}for(let c=0;c<o;c++){const h=4*c,d=e*c;for(let u=0;u<r;u++)t[s+h+u]=e>=u+1?a[d+u]/l:0}}class ni extends Nr{constructor(){super(),this._textures=[],this.type=V,this.format=L,this.internalFormat="RGBA32F"}updateAttribute(e,t){const r=this._textures[e];r.updateFrom(t);const s=r.image,o=this.image;if(s.width!==o.width||s.height!==o.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");const{width:i,height:l,data:c}=o,d=i*l*4*e;let u=t.itemSize;u===3&&(u=4),Pt(r.image.data,u,c,4,d),this.dispose(),this.needsUpdate=!0}setAttributes(e){const t=e[0].count,r=e.length;for(let u=0,n=r;u<n;u++)if(e[u].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");const s=this._textures;for(;s.length<r;){const u=new cr;s.push(u)}for(;s.length>r;)s.pop();for(let u=0,n=r;u<n;u++)s[u].updateFrom(e[u]);const i=s[0].image,l=this.image;(i.width!==l.width||i.height!==l.height||i.depth!==r)&&(l.width=i.width,l.height=i.height,l.depth=r,l.data=new Float32Array(l.width*l.height*l.depth*4));const{data:c,width:h,height:d}=l;for(let u=0,n=r;u<n;u++){const x=s[u],p=h*d*4*u;let f=e[u].itemSize;f===3&&(f=4),Pt(x.image.data,f,c,4,p)}this.dispose(),this.needsUpdate=!0}}class li extends ni{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,r,s){this.setAttributes([e,t,r,s])}}function ot(a,e){return a.uuid<e.uuid?1:a.uuid>e.uuid?-1:0}function at(a){return`${a.source.uuid}:${a.colorSpace}`}function ci(a){const e=new Set,t=[];for(let r=0,s=a.length;r<s;r++){const o=a[r],i=at(o);e.has(i)||(e.add(i),t.push(o))}return t}function ui(a){const e=a.map(r=>r.iesMap||null).filter(r=>r),t=new Set(e);return Array.from(t).sort(ot)}function fi(a){const e=new Set;for(let r=0,s=a.length;r<s;r++){const o=a[r];for(const i in o){const l=o[i];l&&l.isTexture&&e.add(l)}}const t=Array.from(e);return ci(t).sort(ot)}function hi(a){const e=[];return a.traverse(t=>{t.visible&&(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight)&&e.push(t)}),e.sort(ot)}const mr=45,Dt=mr*4;class di{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}}class mi extends J{constructor(){super(new Float32Array(4),1,1),this.format=L,this.type=V,this.wrapS=fe,this.wrapT=fe,this.minFilter=D,this.magFilter=D,this.generateMipmaps=!1,this.features=new di}updateFrom(e,t){function r(m,p,f=-1){if(p in m&&m[p]){const g=at(m[p]);return u[g]}else return f}function s(m,p,f){return p in m?m[p]:f}function o(m,p,f,g){const v=m[p]&&m[p].isTexture?m[p]:null;if(v){v.matrixAutoUpdate&&v.updateMatrix();const b=v.matrix.elements;let w=0;f[g+w++]=b[0],f[g+w++]=b[3],f[g+w++]=b[6],w++,f[g+w++]=b[1],f[g+w++]=b[4],f[g+w++]=b[7],w++}return 8}let i=0;const l=e.length*mr,c=Math.ceil(Math.sqrt(l))||1,{image:h,features:d}=this,u={};for(let m=0,p=t.length;m<p;m++)u[at(t[m])]=m;h.width!==c&&(this.dispose(),h.data=new Float32Array(c*c*4),h.width=c,h.height=c);const n=h.data;d.reset();for(let m=0,p=e.length;m<p;m++){const f=e[m];if(f.isFogVolumeMaterial){d.setUsed("FOG");for(let b=0;b<Dt;b++)n[i+b]=0;n[i+0+0]=f.color.r,n[i+0+1]=f.color.g,n[i+0+2]=f.color.b,n[i+8+3]=s(f,"emissiveIntensity",0),n[i+12+0]=f.emissive.r,n[i+12+1]=f.emissive.g,n[i+12+2]=f.emissive.b,n[i+52+1]=f.density,n[i+52+3]=0,n[i+56+2]=4,i+=Dt;continue}n[i++]=f.color.r,n[i++]=f.color.g,n[i++]=f.color.b,n[i++]=r(f,"map"),n[i++]=s(f,"metalness",0),n[i++]=r(f,"metalnessMap"),n[i++]=s(f,"roughness",0),n[i++]=r(f,"roughnessMap"),n[i++]=s(f,"ior",1.5),n[i++]=s(f,"transmission",0),n[i++]=r(f,"transmissionMap"),n[i++]=s(f,"emissiveIntensity",0),"emissive"in f?(n[i++]=f.emissive.r,n[i++]=f.emissive.g,n[i++]=f.emissive.b):(n[i++]=0,n[i++]=0,n[i++]=0),n[i++]=r(f,"emissiveMap"),n[i++]=r(f,"normalMap"),"normalScale"in f?(n[i++]=f.normalScale.x,n[i++]=f.normalScale.y):(n[i++]=1,n[i++]=1),n[i++]=s(f,"clearcoat",0),n[i++]=r(f,"clearcoatMap"),n[i++]=s(f,"clearcoatRoughness",0),n[i++]=r(f,"clearcoatRoughnessMap"),n[i++]=r(f,"clearcoatNormalMap"),"clearcoatNormalScale"in f?(n[i++]=f.clearcoatNormalScale.x,n[i++]=f.clearcoatNormalScale.y):(n[i++]=1,n[i++]=1),i++,n[i++]=s(f,"sheen",0),"sheenColor"in f?(n[i++]=f.sheenColor.r,n[i++]=f.sheenColor.g,n[i++]=f.sheenColor.b):(n[i++]=0,n[i++]=0,n[i++]=0),n[i++]=r(f,"sheenColorMap"),n[i++]=s(f,"sheenRoughness",0),n[i++]=r(f,"sheenRoughnessMap"),n[i++]=r(f,"iridescenceMap"),n[i++]=r(f,"iridescenceThicknessMap"),n[i++]=s(f,"iridescence",0),n[i++]=s(f,"iridescenceIOR",1.3);const g=s(f,"iridescenceThicknessRange",[100,400]);n[i++]=g[0],n[i++]=g[1],"specularColor"in f?(n[i++]=f.specularColor.r,n[i++]=f.specularColor.g,n[i++]=f.specularColor.b):(n[i++]=1,n[i++]=1,n[i++]=1),n[i++]=r(f,"specularColorMap"),n[i++]=s(f,"specularIntensity",1),n[i++]=r(f,"specularIntensityMap");const v=s(f,"thickness",0)===0&&s(f,"attenuationDistance",1/0)===1/0;if(n[i++]=Number(v),i++,"attenuationColor"in f?(n[i++]=f.attenuationColor.r,n[i++]=f.attenuationColor.g,n[i++]=f.attenuationColor.b):(n[i++]=1,n[i++]=1,n[i++]=1),n[i++]=s(f,"attenuationDistance",1/0),n[i++]=r(f,"alphaMap"),n[i++]=f.opacity,n[i++]=f.alphaTest,!v&&f.transmission>0)n[i++]=0;else switch(f.side){case Hr:n[i++]=1;break;case Br:n[i++]=-1;break;case rr:n[i++]=0;break}n[i++]=Number(s(f,"matte",!1)),n[i++]=Number(s(f,"castShadow",!0)),n[i++]=Number(f.vertexColors)|Number(f.flatShading)<<1,n[i++]=Number(f.transparent),i+=o(f,"map",n,i),i+=o(f,"metalnessMap",n,i),i+=o(f,"roughnessMap",n,i),i+=o(f,"transmissionMap",n,i),i+=o(f,"emissiveMap",n,i),i+=o(f,"normalMap",n,i),i+=o(f,"clearcoatMap",n,i),i+=o(f,"clearcoatNormalMap",n,i),i+=o(f,"clearcoatRoughnessMap",n,i),i+=o(f,"sheenColorMap",n,i),i+=o(f,"sheenRoughnessMap",n,i),i+=o(f,"iridescenceMap",n,i),i+=o(f,"iridescenceThicknessMap",n,i),i+=o(f,"specularColorMap",n,i),i+=o(f,"specularIntensityMap",n,i)}const x=st(n.buffer);return this.hash!==x?(this.hash=x,this.needsUpdate=!0,!0):!1}}const Et=new he;function pi(a){return a?`${a.uuid}:${a.version}`:null}function gi(a,e){for(const t in e)t in a&&(a[t]=e[t])}class kt extends Wr{constructor(e,t,r){const s={format:L,type:et,minFilter:re,magFilter:re,wrapS:ce,wrapT:ce,generateMipmaps:!1,...r};super(e,t,1,s),gi(this.texture,s),this.texture.setTextures=(...i)=>{this.setTextures(...i)},this.hashes=[null];const o=new be(new vi);this.fsQuad=o}setTextures(e,t,r=this.width,s=this.height){const o=e.getRenderTarget(),i=e.toneMapping,l=e.getClearAlpha();e.getClearColor(Et);const c=t.length||1;(r!==this.width||s!==this.height||this.depth!==c)&&(this.setSize(r,s,c),this.hashes=new Array(c).fill(null)),e.setClearColor(0,0),e.toneMapping=Lr;const h=this.fsQuad,d=this.hashes;let u=!1;for(let n=0,x=c;n<x;n++){const m=t[n],p=pi(m);m&&(d[n]!==p||m.isWebGLRenderTarget)&&(m.matrixAutoUpdate=!1,m.matrix.identity(),h.material.map=m,e.setRenderTarget(this,n),h.render(e),m.updateMatrix(),m.matrixAutoUpdate=!0,d[n]=p,u=!0)}return h.material.map=null,e.setClearColor(Et,l),e.setRenderTarget(o),e.toneMapping=i,u}dispose(){super.dispose(),this.fsQuad.dispose()}}class vi extends We{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				varying vec2 vUv;
				void main() {

					gl_FragColor = texture2D( map, vUv );

				}
			`})}}function xi(a,e=Math.random()){for(let t=a.length-1;t>0;t--){const r=Math.floor(e()*(t+1)),s=a[t];a[t]=a[r],a[r]=s}return a}class bi{constructor(e,t,r=Math.random){const s=e**t,o=new Uint16Array(s);let i=s;for(let l=0;l<s;l++)o[l]=l;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let l=0;l<s;l++)o[l]=l;i=0},this.reshuffle=function(){i=0},this.next=function(){const{samples:l}=this;i>=o.length&&(xi(o,r),this.reshuffle());let c=o[i++];for(let h=0;h<t;h++)l[h]=(c%e+r())/e,c=Math.floor(c/e);return l}}}class yi{constructor(e,t,r=Math.random){let s=0;for(const c of t)s+=c;const o=new Float32Array(s),i=[];let l=0;for(const c of t){const h=new bi(e,c,r);h.samples=new Float32Array(o.buffer,l,h.samples.length),l+=h.samples.length*4,i.push(h)}this.samples=o,this.strataCount=e,this.next=function(){for(const c of i)c.next();return o},this.reshuffle=function(){for(const c of i)c.reshuffle()},this.reset=function(){for(const c of i)c.reset()}}}class Ti{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}}class wi extends J{constructor(e=1,t=1,r=8){super(new Float32Array(1),1,1,L,V),this.minFilter=D,this.magFilter=D,this.strata=r,this.sampler=null,this.generator=new Ti,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,r)}init(e=this.image.height,t=this.image.width,r=this.strata){const{image:s}=this;if(s.width===t&&s.height===e&&this.sampler!==null)return;const o=new Array(e*t).fill(4),i=new yi(r,o,this.random);s.width=t,s.height=e,s.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}}function Si(a,e=Math.random){for(let t=a.length-1;t>0;t--){const r=~~((e()-1e-6)*t),s=a[t];a[t]=a[r],a[r]=s}}function _i(a,e){a.fill(0);for(let t=0;t<e;t++)a[t]=1}class Ot{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){const{score:e,binaryPattern:t}=this;let r=1/0,s=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==0)continue;const l=e[o];l<r&&(r=l,s=o)}return s}findCluster(){const{score:e,binaryPattern:t}=this;let r=-1/0,s=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==1)continue;const l=e[o];l>r&&(r=l,s=o)}return s}setSigma(e){if(e===this.sigma)return;const t=~~(Math.sqrt(20*e**2)+1),r=2*t+1,s=new Float32Array(r*r),o=e*e;for(let i=-t;i<=t;i++)for(let l=-t;l<=t;l++){const c=(t+l)*r+i+t,h=i*i+l*l;s[c]=Math.E**(-h/(2*o))}this.lookupTable=s,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){const{binaryPattern:e,score:t,size:r}=this;t.fill(0);for(let s=0,o=e.length;s<o;s++)if(e[s]===0){const i=~~(s/r),l=s-i*r;this.updateScore(l,i,1),e[s]=1}else e[s]=0}updateScore(e,t,r){const{size:s,score:o,lookupTable:i}=this,l=this.radius,c=2*l+1;for(let h=-l;h<=l;h++)for(let d=-l;d<=l;d++){const u=(l+d)*c+h+l,n=i[u];let x=e+h;x=x<0?s+x:x%s;let m=t+d;m=m<0?s+m:m%s;const p=m*s+x;o[p]+=r*n}}addPointIndex(e){this.binaryPattern[e]=1;const t=this.size,r=~~(e/t),s=e-r*t;this.updateScore(s,r,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;const t=this.size,r=~~(e/t),s=e-r*t;this.updateScore(s,r,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}}class Ii{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new Ot(1),this.savedSamples=new Ot(1)}generate(){const{samples:e,savedSamples:t,sigma:r,majorityPointsRatio:s,size:o}=this;e.resize(o),e.setSigma(r);const i=Math.floor(o*o*s),l=e.binaryPattern;_i(l,i),Si(l,this.random);for(let u=0,n=l.length;u<n;u++)l[u]===1&&e.addPointIndex(u);for(;;){const u=e.findCluster();e.removePointIndex(u);const n=e.findVoid();if(u===n){e.addPointIndex(u);break}e.addPointIndex(n)}const c=new Uint32Array(o*o);t.copy(e);let h;for(h=e.count-1;h>=0;){const u=e.findCluster();e.removePointIndex(u),c[u]=h,h--}const d=o*o;for(h=t.count;h<d/2;){const u=t.findVoid();t.addPointIndex(u),c[u]=h,h++}for(t.invert();h<d;){const u=t.findCluster();t.removePointIndex(u),c[u]=h,h++}return{data:c,maxValue:d}}}function Ri(a){return a>=3?4:a}function Mi(a){switch(a){case 1:return He;case 2:return Qt;default:return L}}class Ci extends J{constructor(e=64,t=1){super(new Float32Array(4),1,1,L,V),this.minFilter=D,this.magFilter=D,this.size=e,this.channels=t,this.update()}update(){const e=this.channels,t=this.size,r=new Ii;r.channels=e,r.size=t;const s=Ri(e),o=Mi(s);(this.image.width!==t||o!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*s),this.format=o,this.dispose());const i=this.image.data;for(let l=0,c=e;l<c;l++){const h=r.generate(),d=h.data,u=h.maxValue;for(let n=0,x=d.length;n<x;n++){const m=d[n]/u;i[n*s+l]=m}}this.needsUpdate=!0}}const Ai=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`,Fi=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`,Pi=`

	#define RECT_AREA_LIGHT_TYPE 0
	#define CIRC_AREA_LIGHT_TYPE 1
	#define SPOT_LIGHT_TYPE 2
	#define DIR_LIGHT_TYPE 3
	#define POINT_LIGHT_TYPE 4

	struct LightsInfo {

		sampler2D tex;
		uint count;

	};

	struct Light {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		// spot light fields
		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

	Light readLightInfo( sampler2D tex, uint index ) {

		uint i = index * 6u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );

		Light l;
		l.position = s0.rgb;
		l.type = int( round( s0.a ) );

		l.color = s1.rgb;
		l.intensity = s1.a;

		l.u = s2.rgb;
		l.v = s3.rgb;
		l.area = s3.a;

		if ( l.type == SPOT_LIGHT_TYPE || l.type == POINT_LIGHT_TYPE ) {

			vec4 s4 = texelFetch1D( tex, i + 4u );
			vec4 s5 = texelFetch1D( tex, i + 5u );
			l.radius = s4.r;
			l.decay = s4.g;
			l.distance = s4.b;
			l.coneCos = s4.a;

			l.penumbraCos = s5.r;
			l.iesProfile = int( round( s5.g ) );

		} else {

			l.radius = 0.0;
			l.decay = 0.0;
			l.distance = 0.0;

			l.coneCos = 0.0;
			l.penumbraCos = 0.0;
			l.iesProfile = - 1;

		}

		return l;

	}

`,Di=`

	struct Material {

		vec3 color;
		int map;

		float metalness;
		int metalnessMap;

		float roughness;
		int roughnessMap;

		float ior;
		float transmission;
		int transmissionMap;

		float emissiveIntensity;
		vec3 emissive;
		int emissiveMap;

		int normalMap;
		vec2 normalScale;

		float clearcoat;
		int clearcoatMap;
		int clearcoatNormalMap;
		vec2 clearcoatNormalScale;
		float clearcoatRoughness;
		int clearcoatRoughnessMap;

		int iridescenceMap;
		int iridescenceThicknessMap;
		float iridescence;
		float iridescenceIor;
		float iridescenceThicknessMinimum;
		float iridescenceThicknessMaximum;

		vec3 specularColor;
		int specularColorMap;

		float specularIntensity;
		int specularIntensityMap;
		bool thinFilm;

		vec3 attenuationColor;
		float attenuationDistance;

		int alphaMap;

		bool castShadow;
		float opacity;
		float alphaTest;

		float side;
		bool matte;

		float sheen;
		vec3 sheenColor;
		int sheenColorMap;
		float sheenRoughness;
		int sheenRoughnessMap;

		bool vertexColors;
		bool flatShading;
		bool transparent;
		bool fogVolume;

		mat3 mapTransform;
		mat3 metalnessMapTransform;
		mat3 roughnessMapTransform;
		mat3 transmissionMapTransform;
		mat3 emissiveMapTransform;
		mat3 normalMapTransform;
		mat3 clearcoatMapTransform;
		mat3 clearcoatNormalMapTransform;
		mat3 clearcoatRoughnessMapTransform;
		mat3 sheenColorMapTransform;
		mat3 sheenRoughnessMapTransform;
		mat3 iridescenceMapTransform;
		mat3 iridescenceThicknessMapTransform;
		mat3 specularColorMapTransform;
		mat3 specularIntensityMapTransform;

	};

	mat3 readTextureTransform( sampler2D tex, uint index ) {

		mat3 textureTransform;

		vec4 row1 = texelFetch1D( tex, index );
		vec4 row2 = texelFetch1D( tex, index + 1u );

		textureTransform[0] = vec3(row1.r, row2.r, 0.0);
		textureTransform[1] = vec3(row1.g, row2.g, 0.0);
		textureTransform[2] = vec3(row1.b, row2.b, 1.0);

		return textureTransform;

	}

	Material readMaterialInfo( sampler2D tex, uint index ) {

		uint i = index * 45u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );
		vec4 s4 = texelFetch1D( tex, i + 4u );
		vec4 s5 = texelFetch1D( tex, i + 5u );
		vec4 s6 = texelFetch1D( tex, i + 6u );
		vec4 s7 = texelFetch1D( tex, i + 7u );
		vec4 s8 = texelFetch1D( tex, i + 8u );
		vec4 s9 = texelFetch1D( tex, i + 9u );
		vec4 s10 = texelFetch1D( tex, i + 10u );
		vec4 s11 = texelFetch1D( tex, i + 11u );
		vec4 s12 = texelFetch1D( tex, i + 12u );
		vec4 s13 = texelFetch1D( tex, i + 13u );
		vec4 s14 = texelFetch1D( tex, i + 14u );

		Material m;
		m.color = s0.rgb;
		m.map = int( round( s0.a ) );

		m.metalness = s1.r;
		m.metalnessMap = int( round( s1.g ) );
		m.roughness = s1.b;
		m.roughnessMap = int( round( s1.a ) );

		m.ior = s2.r;
		m.transmission = s2.g;
		m.transmissionMap = int( round( s2.b ) );
		m.emissiveIntensity = s2.a;

		m.emissive = s3.rgb;
		m.emissiveMap = int( round( s3.a ) );

		m.normalMap = int( round( s4.r ) );
		m.normalScale = s4.gb;

		m.clearcoat = s4.a;
		m.clearcoatMap = int( round( s5.r ) );
		m.clearcoatRoughness = s5.g;
		m.clearcoatRoughnessMap = int( round( s5.b ) );
		m.clearcoatNormalMap = int( round( s5.a ) );
		m.clearcoatNormalScale = s6.rg;

		m.sheen = s6.a;
		m.sheenColor = s7.rgb;
		m.sheenColorMap = int( round( s7.a ) );
		m.sheenRoughness = s8.r;
		m.sheenRoughnessMap = int( round( s8.g ) );

		m.iridescenceMap = int( round( s8.b ) );
		m.iridescenceThicknessMap = int( round( s8.a ) );
		m.iridescence = s9.r;
		m.iridescenceIor = s9.g;
		m.iridescenceThicknessMinimum = s9.b;
		m.iridescenceThicknessMaximum = s9.a;

		m.specularColor = s10.rgb;
		m.specularColorMap = int( round( s10.a ) );

		m.specularIntensity = s11.r;
		m.specularIntensityMap = int( round( s11.g ) );
		m.thinFilm = bool( s11.b );

		m.attenuationColor = s12.rgb;
		m.attenuationDistance = s12.a;

		m.alphaMap = int( round( s13.r ) );

		m.opacity = s13.g;
		m.alphaTest = s13.b;
		m.side = s13.a;

		m.matte = bool( s14.r );
		m.castShadow = bool( s14.g );
		m.vertexColors = bool( int( s14.b ) & 1 );
		m.flatShading = bool( int( s14.b ) & 2 );
		m.fogVolume = bool( int( s14.b ) & 4 );
		m.transparent = bool( s14.a );

		uint firstTextureTransformIdx = i + 15u;

		// mat3( 1.0 ) is an identity matrix
		m.mapTransform = m.map == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx );
		m.metalnessMapTransform = m.metalnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 2u );
		m.roughnessMapTransform = m.roughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 4u );
		m.transmissionMapTransform = m.transmissionMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 6u );
		m.emissiveMapTransform = m.emissiveMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 8u );
		m.normalMapTransform = m.normalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 10u );
		m.clearcoatMapTransform = m.clearcoatMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 12u );
		m.clearcoatNormalMapTransform = m.clearcoatNormalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 14u );
		m.clearcoatRoughnessMapTransform = m.clearcoatRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 16u );
		m.sheenColorMapTransform = m.sheenColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 18u );
		m.sheenRoughnessMapTransform = m.sheenRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 20u );
		m.iridescenceMapTransform = m.iridescenceMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 22u );
		m.iridescenceThicknessMapTransform = m.iridescenceThicknessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 24u );
		m.specularColorMapTransform = m.specularColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 26u );
		m.specularIntensityMapTransform = m.specularIntensityMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 28u );

		return m;

	}

`,Ei=`

	struct SurfaceRecord {

		// surface type
		bool volumeParticle;

		// geometry
		vec3 faceNormal;
		bool frontFace;
		vec3 normal;
		mat3 normalBasis;
		mat3 normalInvBasis;

		// cached properties
		float eta;
		float f0;

		// material
		float roughness;
		float filteredRoughness;
		float metalness;
		vec3 color;
		vec3 emission;

		// transmission
		float ior;
		float transmission;
		bool thinFilm;
		vec3 attenuationColor;
		float attenuationDistance;

		// clearcoat
		vec3 clearcoatNormal;
		mat3 clearcoatBasis;
		mat3 clearcoatInvBasis;
		float clearcoat;
		float clearcoatRoughness;
		float filteredClearcoatRoughness;

		// sheen
		float sheen;
		vec3 sheenColor;
		float sheenRoughness;

		// iridescence
		float iridescence;
		float iridescenceIor;
		float iridescenceThickness;

		// specular
		vec3 specularColor;
		float specularIntensity;
	};

	struct ScatterRecord {
		float specularPdf;
		float pdf;
		vec3 direction;
		vec3 color;
	};

`,ki=`

	// samples the the given environment map in the given direction
	vec3 sampleEquirectColor( sampler2D envMap, vec3 direction ) {

		return texture2D( envMap, equirectDirectionToUv( direction ) ).rgb;

	}

	// gets the pdf of the given direction to sample
	float equirectDirectionPdf( vec3 direction ) {

		vec2 uv = equirectDirectionToUv( direction );
		float theta = uv.y * PI;
		float sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

	// samples the color given env map with CDF and returns the pdf of the direction
	float sampleEquirect( vec3 direction, inout vec3 color ) {

		float totalSum = envMapInfo.totalSum;
		if ( totalSum == 0.0 ) {

			color = vec3( 0.0 );
			return 1.0;

		}

		vec2 uv = equirectDirectionToUv( direction );
		color = texture2D( envMapInfo.map, uv ).rgb;

		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}

	// samples a direction of the envmap with color and retrieves pdf
	float sampleEquirectProbability( vec2 r, inout vec3 color, inout vec3 direction ) {

		// sample env map cdf
		float v = texture2D( envMapInfo.marginalWeights, vec2( r.x, 0.0 ) ).x;
		float u = texture2D( envMapInfo.conditionalWeights, vec2( r.y, v ) ).x;
		vec2 uv = vec2( u, v );

		vec3 derivedDirection = equirectUvToDirection( uv );
		direction = derivedDirection;
		color = texture2D( envMapInfo.map, uv ).rgb;

		float totalSum = envMapInfo.totalSum;
		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}
`,Oi=`

	float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

	float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	}

	float getPhotometricAttenuation( sampler2DArray iesProfiles, int iesProfile, vec3 posToLight, vec3 lightDir, vec3 u, vec3 v ) {

		float cosTheta = dot( posToLight, lightDir );
		float angle = acos( cosTheta ) / PI;

		return texture2D( iesProfiles, vec3( angle, 0.0, iesProfile ) ).r;

	}

	struct LightRecord {

		float dist;
		vec3 direction;
		float pdf;
		vec3 emission;
		int type;

	};

	bool intersectLightAtIndex( sampler2D lights, vec3 rayOrigin, vec3 rayDirection, uint l, inout LightRecord lightRec ) {

		bool didHit = false;
		Light light = readLightInfo( lights, l );

		vec3 u = light.u;
		vec3 v = light.v;

		// check for backface
		vec3 normal = normalize( cross( u, v ) );
		if ( dot( normal, rayDirection ) > 0.0 ) {

			u *= 1.0 / dot( u, u );
			v *= 1.0 / dot( v, v );

			float dist;

			// MIS / light intersection is not supported for punctual lights.
			if(
				( light.type == RECT_AREA_LIGHT_TYPE && intersectsRectangle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) ) ||
				( light.type == CIRC_AREA_LIGHT_TYPE && intersectsCircle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) )
			) {

				float cosTheta = dot( rayDirection, normal );
				didHit = true;
				lightRec.dist = dist;
				lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
				lightRec.emission = light.color * light.intensity;
				lightRec.direction = rayDirection;
				lightRec.type = light.type;

			}

		}

		return didHit;

	}

	LightRecord randomAreaLightSample( Light light, vec3 rayOrigin, vec2 ruv ) {

		vec3 randomPos;
		if( light.type == RECT_AREA_LIGHT_TYPE ) {

			// rectangular area light
			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if( light.type == CIRC_AREA_LIGHT_TYPE ) {

			// circular area light
			float r = 0.5 * sqrt( ruv.x );
			float theta = ruv.y * 2.0 * PI;
			float x = r * cos( theta );
			float y = r * sin( theta );

			randomPos = light.position + light.u * x + light.v * y;

		}

		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );
		vec3 direction = toLight / dist;
		vec3 lightNormal = normalize( cross( light.u, light.v ) );

		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.emission = light.color * light.intensity;
		lightRec.dist = dist;
		lightRec.direction = direction;

		// TODO: the denominator is potentially zero
		lightRec.pdf = lightDistSq / ( light.area * dot( direction, lightNormal ) );

		return lightRec;

	}

	LightRecord randomSpotLightSample( Light light, sampler2DArray iesProfiles, vec3 rayOrigin, vec2 ruv ) {

		float radius = light.radius * sqrt( ruv.x );
		float theta = ruv.y * 2.0 * PI;
		float x = radius * cos( theta );
		float y = radius * sin( theta );

		vec3 u = light.u;
		vec3 v = light.v;
		vec3 normal = normalize( cross( u, v ) );

		float angle = acos( light.coneCos );
		float angleTan = tan( angle );
		float startDistance = light.radius / max( angleTan, EPSILON );

		vec3 randomPos = light.position - normal * startDistance + u * x + v * y;
		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );

		vec3 direction = toLight / max( dist, EPSILON );
		float cosTheta = dot( direction, normal );

		float spotAttenuation = light.iesProfile != - 1 ?
			getPhotometricAttenuation( iesProfiles, light.iesProfile, direction, normal, u, v ) :
			getSpotAttenuation( light.coneCos, light.penumbraCos, cosTheta );

		float distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );
		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.dist = dist;
		lightRec.direction = direction;
		lightRec.emission = light.color * light.intensity * distanceAttenuation * spotAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

	LightRecord randomLightSample( sampler2D lights, sampler2DArray iesProfiles, uint lightCount, vec3 rayOrigin, vec3 ruv ) {

		LightRecord result;

		// pick a random light
		uint l = uint( ruv.x * float( lightCount ) );
		Light light = readLightInfo( lights, l );

		if ( light.type == SPOT_LIGHT_TYPE ) {

			result = randomSpotLightSample( light, iesProfiles, rayOrigin, ruv.yz );

		} else if ( light.type == POINT_LIGHT_TYPE ) {

			vec3 lightRay = light.u - rayOrigin;
			float lightDist = length( lightRay );
			float cutoffDistance = light.distance;
			float distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
			if ( cutoffDistance > 0.0 ) {

				distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDist / cutoffDistance ) ) );

			}

			LightRecord rec;
			rec.direction = normalize( lightRay );
			rec.dist = length( lightRay );
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity * distanceFalloff;
			rec.type = light.type;
			result = rec;

		} else if ( light.type == DIR_LIGHT_TYPE ) {

			LightRecord rec;
			rec.dist = 1e10;
			rec.direction = light.u;
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity;
			rec.type = light.type;

			result = rec;

		} else {

			// sample the light
			result = randomAreaLightSample( light, rayOrigin, ruv.yz );

		}

		return result;

	}

`,zi=`

	vec3 sampleHemisphere( vec3 n, vec2 uv ) {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		float sign = n.z == 0.0 ? 1.0 : sign( n.z );
		float a = - 1.0 / ( sign + n.z );
		float b = n.x * n.y * a;
		vec3 b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		vec3 b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		float r = sqrt( uv.x );
		float theta = 2.0 * PI * uv.y;
		float x = r * cos( theta );
		float y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

	vec2 sampleTriangle( vec2 a, vec2 b, vec2 c, vec2 r ) {

		// get the edges of the triangle and the diagonal across the
		// center of the parallelogram
		vec2 e1 = a - b;
		vec2 e2 = c - b;
		vec2 diag = normalize( e1 + e2 );

		// pick the point in the parallelogram
		if ( r.x + r.y > 1.0 ) {

			r = vec2( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}

	vec2 sampleCircle( vec2 uv ) {

		float angle = 2.0 * PI * uv.x;
		float radius = sqrt( uv.y );
		return vec2( cos( angle ), sin( angle ) ) * radius;

	}

	vec3 sampleSphere( vec2 uv ) {

		float u = ( uv.x - 0.5 ) * 2.0;
		float t = uv.y * PI * 2.0;
		float f = sqrt( 1.0 - u * u );

		return vec3( f * cos( t ), f * sin( t ), u );

	}

	vec2 sampleRegularPolygon( int sides, vec3 uvw ) {

		sides = max( sides, 3 );

		vec3 r = uvw;
		float anglePerSegment = 2.0 * PI / float( sides );
		float segment = floor( float( sides ) * r.x );

		float angle1 = anglePerSegment * segment;
		float angle2 = angle1 + anglePerSegment;
		vec2 a = vec2( sin( angle1 ), cos( angle1 ) );
		vec2 b = vec2( 0.0, 0.0 );
		vec2 c = vec2( sin( angle2 ), cos( angle2 ) );

		return sampleTriangle( a, b, c, r.yz );

	}

	// samples an aperture shape with the given number of sides. 0 means circle
	vec2 sampleAperture( int blades, vec3 uvw ) {

		return blades == 0 ?
			sampleCircle( uvw.xy ) :
			sampleRegularPolygon( blades, uvw );

	}


`,Ni=`

	bool totalInternalReflection( float cosTheta, float eta ) {

		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

	// https://google.github.io/filament/Filament.md.html#materialsystem/diffusebrdf
	float schlickFresnel( float cosine, float f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0, vec3 f90 ) {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	float dielectricFresnel( float cosThetaI, float eta ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float ni = eta;
		float nt = 1.0;

		// Check for total internal reflection
		float sinThetaISq = 1.0f - cosThetaI * cosThetaI;
		float sinThetaTSq = eta * eta * sinThetaISq;
		if( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		float sinThetaT = sqrt( sinThetaTSq );

		float cosThetaT = sqrt( max( 0.0, 1.0f - sinThetaT * sinThetaT ) );
		float rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		float rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

	// https://raytracing.github.io/books/RayTracingInOneWeekend.html#dielectrics/schlickapproximation
	float iorRatioToF0( float eta ) {

		return pow( ( 1.0 - eta ) / ( 1.0 + eta ), 2.0 );

	}

	vec3 evaluateFresnel( float cosTheta, float eta, vec3 f0, vec3 f90 ) {

		if ( totalInternalReflection( cosTheta, eta ) ) {

			return f90;

		}

		return schlickFresnel( cosTheta, f0, f90 );

	}

	// TODO: disney fresnel was removed and replaced with this fresnel function to better align with
	// the glTF but is causing blown out pixels. Should be revisited
	// float evaluateFresnelWeight( float cosTheta, float eta, float f0 ) {

	// 	if ( totalInternalReflection( cosTheta, eta ) ) {

	// 		return 1.0;

	// 	}

	// 	return schlickFresnel( cosTheta, f0 );

	// }

	// https://schuttejoe.github.io/post/disneybsdf/
	float disneyFresnel( vec3 wo, vec3 wi, vec3 wh, float f0, float eta, float metalness ) {

		float dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		float dotHL = dot( wi, wh );
		float dielectricFresnel = dielectricFresnel( abs( dotHV ), eta );
		float metallicFresnel = schlickFresnel( dotHL, f0 );

		return mix( dielectricFresnel, metallicFresnel, metalness );

	}

`,Bi=`

	// Fast arccos approximation used to remove banding artifacts caused by numerical errors in acos.
	// This is a cubic Lagrange interpolating polynomial for x = [-1, -1/2, 0, 1/2, 1].
	// For more information see: https://github.com/gkjohnson/three-gpu-pathtracer/pull/171#issuecomment-1152275248
	float acosApprox( float x ) {

		x = clamp( x, -1.0, 1.0 );
		return ( - 0.69813170079773212 * x * x - 0.87266462599716477 ) * x + 1.5707963267948966;

	}

	// An acos with input values bound to the range [-1, 1].
	float acosSafe( float x ) {

		return acos( clamp( x, -1.0, 1.0 ) );

	}

	float saturateCos( float val ) {

		return clamp( val, 0.001, 1.0 );

	}

	float square( float t ) {

		return t * t;

	}

	vec2 square( vec2 t ) {

		return t * t;

	}

	vec3 square( vec3 t ) {

		return t * t;

	}

	vec4 square( vec4 t ) {

		return t * t;

	}

	vec2 rotateVector( vec2 v, float t ) {

		float ac = cos( t );
		float as = sin( t );
		return vec2(
			v.x * ac - v.y * as,
			v.x * as + v.y * ac
		);

	}

	// forms a basis with the normal vector as Z
	mat3 getBasisFromNormal( vec3 normal ) {

		vec3 other;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3( 0.0, 1.0, 0.0 );

		} else {

			other = vec3( 1.0, 0.0, 0.0 );

		}

		vec3 ortho = normalize( cross( normal, other ) );
		vec3 ortho2 = normalize( cross( normal, ortho ) );
		return mat3( ortho2, ortho, normal );

	}

`,Hi=`

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the rectangle on that same plane.
	// Plane intersection: https://lousodrome.net/blog/light/2020/07/03/intersection-of-a-ray-and-a-plane/
	bool intersectsRectangle( vec3 center, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 p = rayOrigin + rayDirection * t;
			vec3 vi = p - center;

			// check if p falls inside the rectangle
			float a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				float a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					dist = t;
					return true;

				}

			}

		}

		return false;

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the circle on that same plane. See above URL for a description of the plane intersection algorithm.
	bool intersectsCircle( vec3 position, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 hit = rayOrigin + rayDirection * t;
			vec3 vi = hit - position;

			float a1 = dot( u, vi );
			float a2 = dot( v, vi );

			if( length( vec2( a1, a2 ) ) <= 0.5 ) {

				dist = t;
				return true;

			}

		}

		return false;

	}

`,Wi=`

	// add texel fetch functions for texture arrays
	vec4 texelFetch1D( sampler2DArray tex, int layer, uint index ) {

		uint width = uint( textureSize( tex, 0 ).x );
		uvec2 uv;
		uv.x = index % width;
		uv.y = index / width;

		return texelFetch( tex, ivec3( uv, layer ), 0 );

	}

	vec4 textureSampleBarycoord( sampler2DArray tex, int layer, vec3 barycoord, uvec3 faceIndices ) {

		return
			barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +
			barycoord.y * texelFetch1D( tex, layer, faceIndices.y ) +
			barycoord.z * texelFetch1D( tex, layer, faceIndices.z );

	}

`,pr=`

	// TODO: possibly this should be renamed something related to material or path tracing logic

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`,zt=`

	// https://www.shadertoy.com/view/wltcRS
	uvec4 WHITE_NOISE_SEED;

	void rng_initialize( vec2 p, int frame ) {

		// white noise seed
		WHITE_NOISE_SEED = uvec4( p, uint( frame ), uint( p.x ) + uint( p.y ) );

	}

	// https://www.pcg-random.org/
	void pcg4d( inout uvec4 v ) {

		v = v * 1664525u + 1013904223u;
		v.x += v.y * v.w;
		v.y += v.z * v.x;
		v.z += v.x * v.y;
		v.w += v.y * v.z;
		v = v ^ ( v >> 16u );
		v.x += v.y*v.w;
		v.y += v.z*v.x;
		v.z += v.x*v.y;
		v.w += v.y*v.z;

	}

	// returns [ 0, 1 ]
	float pcgRand() {

		pcg4d( WHITE_NOISE_SEED );
		return float( WHITE_NOISE_SEED.x ) / float( 0xffffffffu );

	}

	vec2 pcgRand2() {

		pcg4d( WHITE_NOISE_SEED );
		return vec2( WHITE_NOISE_SEED.xy ) / float(0xffffffffu);

	}

	vec3 pcgRand3() {

		pcg4d( WHITE_NOISE_SEED );
		return vec3( WHITE_NOISE_SEED.xyz ) / float( 0xffffffffu );

	}

	vec4 pcgRand4() {

		pcg4d( WHITE_NOISE_SEED );
		return vec4( WHITE_NOISE_SEED ) / float( 0xffffffffu );

	}
`,Li=`

	uniform sampler2D stratifiedTexture;
	uniform sampler2D stratifiedOffsetTexture;

	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;
	vec4 pixelSeed = vec4( 0 );

	vec4 rand4( int v ) {

		ivec2 uv = ivec2( v, sobolBounceIndex );
		vec4 stratifiedSample = texelFetch( stratifiedTexture, uv, 0 );
		return fract( stratifiedSample + pixelSeed.r ); // blue noise + stratified samples

	}

	vec3 rand3( int v ) {

		return rand4( v ).xyz;

	}

	vec2 rand2( int v ) {

		return rand4( v ).xy;

	}

	float rand( int v ) {

		return rand4( v ).x;

	}

	void rng_initialize( vec2 screenCoord, int frame ) {

		// tile the small noise texture across the entire screen
		ivec2 noiseSize = ivec2( textureSize( stratifiedOffsetTexture, 0 ) );
		ivec2 pixel = ivec2( screenCoord.xy ) % noiseSize;
		vec2 pixelWidth = 1.0 / vec2( noiseSize );
		vec2 uv = vec2( pixel ) * pixelWidth + pixelWidth * 0.5;

		// note that using "texelFetch" here seems to break Android for some reason
		pixelSeed = texture( stratifiedOffsetTexture, uv );

	}

`,Ui=`

	// diffuse
	float diffuseEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float fl = schlickFresnel( wi.z, 0.0 );
		float fv = schlickFresnel( wo.z, 0.0 );

		float metalFactor = ( 1.0 - surf.metalness );
		float transFactor = ( 1.0 - surf.transmission );
		float rr = 0.5 + 2.0 * surf.roughness * fl * fl;
		float retro = rr * ( fl + fv + fl * fv * ( rr - 1.0f ) );
		float lambert = ( 1.0f - 0.5f * fl ) * ( 1.0f - 0.5f * fv );

		// TODO: subsurface approx?

		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		color = ( 1.0 - F ) * transFactor * metalFactor * wi.z * surf.color * ( retro + lambert ) / PI;

		return wi.z / PI;

	}

	vec3 diffuseDirection( vec3 wo, SurfaceRecord surf ) {

		vec3 lightDirection = sampleSphere( rand2( 11 ) );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

	// specular
	float specularEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// if roughness is set to 0 then D === NaN which results in black pixels
		float metalness = surf.metalness;
		float roughness = surf.filteredRoughness;

		float eta = surf.eta;
		float f0 = surf.f0;

		vec3 f0Color = mix( f0 * surf.specularColor * surf.specularIntensity, surf.color, surf.metalness );
		vec3 f90Color = vec3( mix( surf.specularIntensity, 1.0, surf.metalness ) );
		vec3 F = evaluateFresnel( dot( wo, wh ), eta, f0Color, f90Color );

		vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );
		F = mix( F, iridescenceF,  surf.iridescence );

		// PDF
		// See 14.1.1 Microfacet BxDFs in https://www.pbr-book.org/
		float incidentTheta = acos( wo.z );
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );
		float ggxPdf = D * G1 * max( 0.0, abs( dot( wo, wh ) ) ) / abs ( wo.z );

		color = wi.z * F * G * D / ( 4.0 * abs( wi.z * wo.z ) );
		return ggxPdf / ( 4.0 * dot( wo, wh ) );

	}

	vec3 specularDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 12 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}


	// transmission
	/*
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// See section 4.2 in https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;
		bool thinFilm = surf.thinFilm;

		color = surf.transmission * surf.color;

		float denom = pow( eta * dot( wi, wh ) + dot( wo, wh ), 2.0 );
		return ggxPDF( wo, wh, filteredRoughness ) / denom;

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;

		// sample ggx vndf distribution which gives a new normal
		vec3 halfVector = ggxDirection(
			wo,
			vec2( filteredRoughness ),
			rand2( 13 )
		);

		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );
		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}

		return normalize( lightDirection );

	}
	*/

	// TODO: This is just using a basic cosine-weighted specular distribution with an
	// incorrect PDF value at the moment. Update it to correctly use a GGX distribution
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		color = surf.transmission * surf.color;

		// PDF
		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		// float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		// if ( F >= 1.0 ) {

		// 	return 0.0;

		// }

		// return 1.0 / ( 1.0 - F );

		// reverted to previous to transmission. The above was causing black pixels
		float eta = surf.eta;
		float f0 = surf.f0;
		float cosTheta = min( wo.z, 1.0 );
		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		float reflectance = schlickFresnel( cosTheta, f0 );
		bool cannotRefract = eta * sinTheta > 1.0;
		if ( cannotRefract ) {

			return 0.0;

		}

		return 1.0 / ( 1.0 - reflectance );

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float roughness = surf.filteredRoughness;
		float eta = surf.eta;
		vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );
		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );

		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}
		return normalize( lightDirection );

	}

	// clearcoat
	float clearcoatEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		float ior = 1.5;
		float f0 = iorRatioToF0( ior );
		bool frontFace = surf.frontFace;
		float roughness = surf.filteredClearcoatRoughness;

		float eta = frontFace ? 1.0 / ior : ior;
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float F = schlickFresnel( dot( wi, wh ), f0 );

		float fClearcoat = F * D * G / ( 4.0 * abs( wi.z * wo.z ) );
		color = color * ( 1.0 - surf.clearcoat * F ) + fClearcoat * surf.clearcoat * wi.z;

		// PDF
		// See equation (27) in http://jcgt.org/published/0003/02/03/
		return ggxPDF( wo, wh, roughness ) / ( 4.0 * dot( wi, wh ) );

	}

	vec3 clearcoatDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredClearcoatRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 14 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}

	// sheen
	vec3 sheenColor( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf ) {

		float cosThetaO = saturateCos( wo.z );
		float cosThetaI = saturateCos( wi.z );
		float cosThetaH = wh.z;

		float D = velvetD( cosThetaH, surf.sheenRoughness );
		float G = velvetG( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		vec3 color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );
		color *= wi.z;

		return color;

	}

	// bsdf
	void getLobeWeights(
		vec3 wo, vec3 wi, vec3 wh, vec3 clearcoatWo, SurfaceRecord surf,
		inout float diffuseWeight, inout float specularWeight, inout float transmissionWeight, inout float clearcoatWeight
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;
		// float fEstimate = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float fEstimate = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );

		float transSpecularProb = mix( max( 0.25, fEstimate ), 1.0, metalness );
		float diffSpecularProb = 0.5 + 0.5 * metalness;

		diffuseWeight = ( 1.0 - transmission ) * ( 1.0 - diffSpecularProb );
		specularWeight = transmission * transSpecularProb + ( 1.0 - transmission ) * diffSpecularProb;
		transmissionWeight = transmission * ( 1.0 - transSpecularProb );
		clearcoatWeight = surf.clearcoat * schlickFresnel( clearcoatWo.z, 0.04 );

		float totalWeight = diffuseWeight + specularWeight + transmissionWeight + clearcoatWeight;
		diffuseWeight /= totalWeight;
		specularWeight /= totalWeight;
		transmissionWeight /= totalWeight;
		clearcoatWeight /= totalWeight;
	}

	float bsdfEval(
		vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRecord surf,
		float diffuseWeight, float specularWeight, float transmissionWeight, float clearcoatWeight, inout float specularPdf, inout vec3 color
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;

		float spdf = 0.0;
		float dpdf = 0.0;
		float tpdf = 0.0;
		float cpdf = 0.0;
		color = vec3( 0.0 );

		vec3 halfVector = getHalfVector( wi, wo, surf.eta );

		// diffuse
		if ( diffuseWeight > 0.0 && wi.z > 0.0 ) {

			dpdf = diffuseEval( wo, wi, halfVector, surf, color );
			color *= 1.0 - surf.transmission;

		}

		// ggx specular
		if ( specularWeight > 0.0 && wi.z > 0.0 ) {

			vec3 outColor;
			spdf = specularEval( wo, wi, getHalfVector( wi, wo ), surf, outColor );
			color += outColor;

		}

		// transmission
		if ( transmissionWeight > 0.0 && wi.z < 0.0 ) {

			tpdf = transmissionEval( wo, wi, halfVector, surf, color );

		}

		// sheen
		color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );
		color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;

		// clearcoat
		if ( clearcoatWi.z >= 0.0 && clearcoatWeight > 0.0 ) {

			vec3 clearcoatHalfVector = getHalfVector( clearcoatWo, clearcoatWi );
			cpdf = clearcoatEval( clearcoatWo, clearcoatWi, clearcoatHalfVector, surf, color );

		}

		float pdf =
			dpdf * diffuseWeight
			+ spdf * specularWeight
			+ tpdf * transmissionWeight
			+ cpdf * clearcoatWeight;

		// retrieve specular rays for the shadows flag
		specularPdf = spdf * specularWeight + cpdf * clearcoatWeight;

		return pdf;

	}

	float bsdfResult( vec3 worldWo, vec3 worldWi, SurfaceRecord surf, inout vec3 color ) {

		if ( surf.volumeParticle ) {

			color = surf.color / ( 4.0 * PI );
			return 1.0 / ( 4.0 * PI );

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 wi = normalize( surf.normalInvBasis * worldWi );

		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		vec3 clearcoatWi = normalize( surf.clearcoatInvBasis * worldWi );

		vec3 wh = getHalfVector( wo, wi, surf.eta );
		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		getLobeWeights( wo, wi, wh, clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float specularPdf;
		return bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, specularPdf, color );

	}

	ScatterRecord bsdfSample( vec3 worldWo, SurfaceRecord surf ) {

		if ( surf.volumeParticle ) {

			ScatterRecord sampleRec;
			sampleRec.specularPdf = 0.0;
			sampleRec.pdf = 1.0 / ( 4.0 * PI );
			sampleRec.direction = sampleSphere( rand2( 16 ) );
			sampleRec.color = surf.color / ( 4.0 * PI );
			return sampleRec;

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		mat3 normalBasis = surf.normalBasis;
		mat3 invBasis = surf.normalInvBasis;
		mat3 clearcoatNormalBasis = surf.clearcoatBasis;
		mat3 clearcoatInvBasis = surf.clearcoatInvBasis;

		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		// using normal and basically-reflected ray since we don't have proper half vector here
		getLobeWeights( wo, wo, vec3( 0, 0, 1 ), clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float pdf[4];
		pdf[0] = diffuseWeight;
		pdf[1] = specularWeight;
		pdf[2] = transmissionWeight;
		pdf[3] = clearcoatWeight;

		float cdf[4];
		cdf[0] = pdf[0];
		cdf[1] = pdf[1] + cdf[0];
		cdf[2] = pdf[2] + cdf[1];
		cdf[3] = pdf[3] + cdf[2];

		if( cdf[3] != 0.0 ) {

			float invMaxCdf = 1.0 / cdf[3];
			cdf[0] *= invMaxCdf;
			cdf[1] *= invMaxCdf;
			cdf[2] *= invMaxCdf;
			cdf[3] *= invMaxCdf;

		} else {

			cdf[0] = 1.0;
			cdf[1] = 0.0;
			cdf[2] = 0.0;
			cdf[3] = 0.0;

		}

		vec3 wi;
		vec3 clearcoatWi;

		float r = rand( 15 );
		if ( r <= cdf[0] ) { // diffuse

			wi = diffuseDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[1] ) { // specular

			wi = specularDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[2] ) { // transmission / refraction

			wi = transmissionDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[3] ) { // clearcoat

			clearcoatWi = clearcoatDirection( clearcoatWo, surf );
			wi = normalize( invBasis * normalize( clearcoatNormalBasis * clearcoatWi ) );

		}

		ScatterRecord result;
		result.pdf = bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, result.specularPdf, result.color );
		result.direction = normalize( surf.normalBasis * wi );

		return result;

	}

`,Vi=`

	// returns the hit distance given the material density
	float intersectFogVolume( Material material, float u ) {

		// https://raytracing.github.io/books/RayTracingTheNextWeek.html#volumes/constantdensitymediums
		return material.opacity == 0.0 ? INFINITY : ( - 1.0 / material.opacity ) * log( u );

	}

	ScatterRecord sampleFogVolume( SurfaceRecord surf, vec2 uv ) {

		ScatterRecord sampleRec;
		sampleRec.specularPdf = 0.0;
		sampleRec.pdf = 1.0 / ( 2.0 * PI );
		sampleRec.direction = sampleSphere( uv );
		sampleRec.color = surf.color;
		return sampleRec;

	}

`,Gi=`

	// The GGX functions provide sampling and distribution information for normals as output so
	// in order to get probability of scatter direction the half vector must be computed and provided.
	// [0] https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf
	// [1] https://hal.archives-ouvertes.fr/hal-01509746/document
	// [2] http://jcgt.org/published/0007/04/01/
	// [4] http://jcgt.org/published/0003/02/03/

	// trowbridge-reitz === GGX === GTR

	vec3 ggxDirection( vec3 incidentDir, vec2 roughness, vec2 uv ) {

		// TODO: try GGXVNDF implementation from reference [2], here. Needs to update ggxDistribution
		// function below, as well

		// Implementation from reference [1]
		// stretch view
		vec3 V = normalize( vec3( roughness * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		vec3 T1 = ( V.z < 0.9999 ) ? normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) ) : vec3( 1.0, 0.0, 0.0 );
		vec3 T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		float a = 1.0 / ( 1.0 + V.z );
		float r = sqrt( uv.x );
		float phi = ( uv.y < a ) ? uv.y / a * PI : PI + ( uv.y - a ) / ( 1.0 - a ) * PI;
		float P1 = r * cos( phi );
		float P2 = r * sin( phi ) * ( ( uv.y < a ) ? 1.0 : V.z );

		// compute normal
		vec3 N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( roughness * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

	// Below are PDF and related functions for use in a Monte Carlo path tracer
	// as specified in Appendix B of the following paper
	// See equation (34) from reference [0]
	float ggxLamda( float theta, float roughness ) {

		float tanTheta = tan( theta );
		float tanTheta2 = tanTheta * tanTheta;
		float alpha2 = roughness * roughness;

		float numerator = - 1.0 + sqrt( 1.0 + alpha2 * tanTheta2 );
		return numerator / 2.0;

	}

	// See equation (34) from reference [0]
	float ggxShadowMaskG1( float theta, float roughness ) {

		return 1.0 / ( 1.0 + ggxLamda( theta, roughness ) );

	}

	// See equation (125) from reference [4]
	float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) {

		float incidentTheta = acos( wi.z );
		float scatterTheta = acos( wo.z );
		return 1.0 / ( 1.0 + ggxLamda( incidentTheta, roughness ) + ggxLamda( scatterTheta, roughness ) );

	}

	// See equation (33) from reference [0]
	float ggxDistribution( vec3 halfVector, float roughness ) {

		float a2 = roughness * roughness;
		a2 = max( EPSILON, a2 );
		float cosTheta = halfVector.z;
		float cosTheta4 = pow( cosTheta, 4.0 );

		if ( cosTheta == 0.0 ) return 0.0;

		float theta = acosSafe( halfVector.z );
		float tanTheta = tan( theta );
		float tanTheta2 = pow( tanTheta, 2.0 );

		float denom = PI * cosTheta4 * pow( a2 + tanTheta2, 2.0 );
		return ( a2 / denom );

	}

	// See equation (3) from reference [2]
	float ggxPDF( vec3 wi, vec3 halfVector, float roughness ) {

		float incidentTheta = acos( wi.z );
		float D = ggxDistribution( halfVector, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );

		return D * G1 * max( 0.0, dot( wi, halfVector ) ) / wi.z;

	}

`,qi=`

	// XYZ to sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	vec3 fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 iorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float iorToFresnel0( float transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ) );

	}

	// Fresnel equations for dielectric/dielectric interfaces. See https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;

		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - square( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * square( phase ) );
		xyz /= 1.0685e-7;

		vec3 srgb = XYZ_TO_REC709 * xyz;
		return srgb;

	}

	// See Section 4. Analytic Spectral Integration, A Practical Extension to Microfacet Theory for the Modeling of Varying Iridescence, https://hal.archives-ouvertes.fr/hal-01518344/document
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIor -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIor = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );

		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = square( outsideIOR / iridescenceIor ) * ( 1.0 - square( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = iorToFresnel0( iridescenceIor, outsideIOR );
		float R12 = schlickFresnel( cosTheta1, R0 );
		float R21 = R12;
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIor < outsideIOR ) {

			phi12 = PI;

		}

		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = iorToFresnel0( baseIOR, iridescenceIor );
		vec3 R23 = schlickFresnel( cosTheta2, R1 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[0] < iridescenceIor ) {

			phi23[ 0 ] = PI;

		}

		if ( baseIOR[1] < iridescenceIor ) {

			phi23[ 1 ] = PI;

		}

		if ( baseIOR[2] < iridescenceIor ) {

			phi23[ 2 ] = PI;

		}

		// Phase shift
		float OPD = 2.0 * iridescenceIor * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = square( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

`,$i=`

	// See equation (2) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetD( float cosThetaH, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		float invAlpha = 1.0 / alpha;

		float sqrCosThetaH = cosThetaH * cosThetaH;
		float sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

	float velvetParamsInterpolate( int i, float oneMinusAlphaSquared ) {

		const float p0[5] = float[5]( 25.3245, 3.32435, 0.16801, -1.27393, -4.85967 );
		const float p1[5] = float[5]( 21.5473, 3.82987, 0.19823, -1.97760, -4.32054 );

		return mix( p1[i], p0[i], oneMinusAlphaSquared );

	}

	float velvetL( float x, float alpha ) {

		float oneMinusAlpha = 1.0 - alpha;
		float oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		float a = velvetParamsInterpolate( 0, oneMinusAlphaSquared );
		float b = velvetParamsInterpolate( 1, oneMinusAlphaSquared );
		float c = velvetParamsInterpolate( 2, oneMinusAlphaSquared );
		float d = velvetParamsInterpolate( 3, oneMinusAlphaSquared );
		float e = velvetParamsInterpolate( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

	// See equation (3) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetLambda( float cosTheta, float alpha ) {

		return abs( cosTheta ) < 0.5 ? exp( velvetL( cosTheta, alpha ) ) : exp( 2.0 * velvetL( 0.5, alpha ) - velvetL( 1.0 - cosTheta, alpha ) );

	}

	// See Section 3, Shadowing Term, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetG( float cosThetaO, float cosThetaI, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + velvetLambda( cosThetaO, alpha ) + velvetLambda( cosThetaI, alpha ) );

	}

	float directionalAlbedoSheen( float cosTheta, float alpha ) {

		cosTheta = saturate( cosTheta );

		float c = 1.0 - cosTheta;
		float c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

	float sheenAlbedoScaling( vec3 wo, vec3 wi, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );
		float eWi = directionalAlbedoSheen( saturateCos( wi.z ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

	// See Section 5, Layering, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float sheenAlbedoScaling( vec3 wo, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );

		return 1.0 - maxSheenColor * eWo;

	}

`,ji=`

#ifndef FOG_CHECK_ITERATIONS
#define FOG_CHECK_ITERATIONS 30
#endif

// returns whether the given material is a fog material or not
bool isMaterialFogVolume( sampler2D materials, uint materialIndex ) {

	uint i = materialIndex * 45u;
	vec4 s14 = texelFetch1D( materials, i + 14u );
	return bool( int( s14.b ) & 4 );

}

// returns true if we're within the first fog volume we hit
bool bvhIntersectFogVolumeHit(
	vec3 rayOrigin, vec3 rayDirection,
	usampler2D materialIndexAttribute, sampler2D materials,
	inout Material material
) {

	material.fogVolume = false;

	for ( int i = 0; i < FOG_CHECK_ITERATIONS; i ++ ) {

		// find nearest hit
		uvec4 faceIndices = uvec4( 0u );
		vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
		vec3 barycoord = vec3( 0.0 );
		float side = 1.0;
		float dist = 0.0;
		bool hit = bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
		if ( hit ) {

			// if it's a fog volume return whether we hit the front or back face
			uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
			if ( isMaterialFogVolume( materials, materialIndex ) ) {

				material = readMaterialInfo( materials, materialIndex );
				return side == - 1.0;

			} else {

				// move the ray forward
				rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

			}

		} else {

			return false;

		}

	}

	return false;

}

`,Yi=`

	// step through multiple surface hits and accumulate color attenuation based on transmissive surfaces
	// returns true if a solid surface was hit
	bool attenuateHit(
		RenderState state,
		Ray ray, float rayDist,
		out vec3 color
	) {

		// store the original bounce index so we can reset it after
		uint originalBounceIndex = sobolBounceIndex;

		int traversals = state.traversals;
		int transmissiveTraversals = state.transmissiveTraversals;
		bool isShadowRay = state.isShadowRay;
		Material fogMaterial = state.fogMaterial;

		vec3 startPoint = ray.origin;

		// hit results
		SurfaceHit surfaceHit;

		color = vec3( 1.0 );

		bool result = true;
		for ( int i = 0; i < traversals; i ++ ) {

			sobolBounceIndex ++;

			int hitType = traceScene( ray, fogMaterial, surfaceHit );

			if ( hitType == FOG_HIT ) {

				result = true;
				break;

			} else if ( hitType == SURFACE_HIT ) {

				float totalDist = distance( startPoint, ray.origin + ray.direction * surfaceHit.dist );
				if ( totalDist > rayDist ) {

					result = false;
					break;

				}

				// TODO: attenuate the contribution based on the PDF of the resulting ray including refraction values
				// Should be able to work using the material BSDF functions which will take into account specularity, etc.
				// TODO: should we account for emissive surfaces here?

				uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
				Material material = readMaterialInfo( materials, materialIndex );

				// adjust the ray to the new surface
				bool isEntering = surfaceHit.side == 1.0;
				ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

				#if FEATURE_FOG

				if ( material.fogVolume ) {

					fogMaterial = material;
					fogMaterial.fogVolume = surfaceHit.side == 1.0;
					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;
					continue;

				}

				#endif

				if ( ! material.castShadow && isShadowRay ) {

					continue;

				}

				vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
				vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

				// albedo
				vec4 albedo = vec4( material.color, material.opacity );
				if ( material.map != - 1 ) {

					vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
					albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

				}

				if ( material.vertexColors ) {

					albedo *= vertexColor;

				}

				// alphaMap
				if ( material.alphaMap != - 1 ) {

					albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

				}

				// transmission
				float transmission = material.transmission;
				if ( material.transmissionMap != - 1 ) {

					vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
					transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

				}

				// metalness
				float metalness = material.metalness;
				if ( material.metalnessMap != - 1 ) {

					vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
					metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

				}

				float alphaTest = material.alphaTest;
				bool useAlphaTest = alphaTest != 0.0;
				float transmissionFactor = ( 1.0 - metalness ) * transmission;
				if (
					transmissionFactor < rand( 9 ) && ! (
						// material sidedness
						material.side != 0.0 && surfaceHit.side == material.side

						// alpha test
						|| useAlphaTest && albedo.a < alphaTest

						// opacity
						|| material.transparent && ! useAlphaTest && albedo.a < rand( 10 )
					)
				) {

					result = true;
					break;

				}

				if ( surfaceHit.side == 1.0 && isEntering ) {

					// only attenuate by surface color on the way in
					color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );

				} else if ( surfaceHit.side == - 1.0 ) {

					// attenuate by medium once we hit the opposite side of the model
					color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );

				}

				bool isTransmissiveRay = dot( ray.direction, surfaceHit.faceNormal * surfaceHit.side ) < 0.0;
				if ( ( isTransmissiveRay || isEntering ) && transmissiveTraversals > 0 ) {

					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;

				}

			} else {

				result = false;
				break;

			}

		}

		// reset the bounce index
		sobolBounceIndex = originalBounceIndex;
		return result;

	}

`,Xi=`

	vec3 ndcToRayOrigin( vec2 coord ) {

		vec4 rayOrigin4 = cameraWorldMatrix * invProjectionMatrix * vec4( coord, - 1.0, 1.0 );
		return rayOrigin4.xyz / rayOrigin4.w;
	}

	Ray getCameraRay() {

		vec2 ssd = vec2( 1.0 ) / resolution;

		// Jitter the camera ray by finding a uv coordinate at a random sample
		// around this pixel's UV coordinate for AA
		vec2 ruv = rand2( 0 );
		vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );
		Ray ray;

		#if CAMERA_TYPE == 2

			// Equirectangular projection
			vec4 rayDirection4 = vec4( equirectUvToDirection( jitteredUv ), 0.0 );
			vec4 rayOrigin4 = vec4( 0.0, 0.0, 0.0, 1.0 );

			rayDirection4 = cameraWorldMatrix * rayDirection4;
			rayOrigin4 = cameraWorldMatrix * rayOrigin4;

			ray.direction = normalize( rayDirection4.xyz );
			ray.origin = rayOrigin4.xyz / rayOrigin4.w;

		#else

			// get [- 1, 1] normalized device coordinates
			vec2 ndc = 2.0 * jitteredUv - vec2( 1.0 );
			ray.origin = ndcToRayOrigin( ndc );

			#if CAMERA_TYPE == 1

				// Orthographic projection
				ray.direction = ( cameraWorldMatrix * vec4( 0.0, 0.0, - 1.0, 0.0 ) ).xyz;
				ray.direction = normalize( ray.direction );

			#else

				// Perspective projection
				ray.direction = normalize( mat3( cameraWorldMatrix ) * ( invProjectionMatrix * vec4( ndc, 0.0, 1.0 ) ).xyz );

			#endif

		#endif

		#if FEATURE_DOF
		{

			// depth of field
			vec3 focalPoint = ray.origin + normalize( ray.direction ) * physicalCamera.focusDistance;

			// get the aperture sample
			// if blades === 0 then we assume a circle
			vec3 shapeUVW= rand3( 1 );
			int blades = physicalCamera.apertureBlades;
			float anamorphicRatio = physicalCamera.anamorphicRatio;
			vec2 apertureSample = blades == 0 ? sampleCircle( shapeUVW.xy ) : sampleRegularPolygon( blades, shapeUVW );
			apertureSample *= physicalCamera.bokehSize * 0.5 * 1e-3;

			// rotate the aperture shape
			apertureSample =
				rotateVector( apertureSample, physicalCamera.apertureRotation ) *
				saturate( vec2( anamorphicRatio, 1.0 / anamorphicRatio ) );

			// create the new ray
			ray.origin += ( cameraWorldMatrix * vec4( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = focalPoint - ray.origin;

		}
		#endif

		ray.direction = normalize( ray.direction );

		return ray;

	}

`,Qi=`

	vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {

		vec3 result = vec3( 0.0 );

		// uniformly pick a light or environment map
		if( lightsDenom != 0.0 && rand( 5 ) < float( lights.count ) / lightsDenom ) {

			// sample a light or environment
			LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, rand3( 6 ) );

			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, lightRec.direction ) < 0.0;
			if ( isSampleBelowSurface ) {

				lightRec.pdf = 0.0;

			}

			// check if a ray could even reach the light area
			Ray lightRay;
			lightRay.origin = rayOrigin;
			lightRay.direction = lightRec.direction;
			vec3 attenuatedColor;
			if (
				lightRec.pdf > 0.0 &&
				isDirectionValid( lightRec.direction, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, lightRay, lightRec.dist, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float lightMaterialPdf = bsdfResult( worldWo, lightRec.direction, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( lightMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					float lightPdf = lightRec.pdf / lightsDenom;
					float misWeight = lightRec.type == SPOT_LIGHT_TYPE || lightRec.type == DIR_LIGHT_TYPE || lightRec.type == POINT_LIGHT_TYPE ? 1.0 : misHeuristic( lightPdf, lightMaterialPdf );
					result = attenuatedColor * lightRec.emission * state.throughputColor * sampleColor * misWeight / lightPdf;

				}

			}

		} else if ( envMapInfo.totalSum != 0.0 && environmentIntensity != 0.0 ) {

			// find a sample in the environment map to include in the contribution
			vec3 envColor, envDirection;
			float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection );
			envDirection = invEnvRotation3x3 * envDirection;

			// this env sampling is not set up for transmissive sampling and yields overly bright
			// results so we ignore the sample in this case.
			// TODO: this should be improved but how? The env samples could traverse a few layers?
			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, envDirection ) < 0.0;
			if ( isSampleBelowSurface ) {

				envPdf = 0.0;

			}

			// check if a ray could even reach the surface
			Ray envRay;
			envRay.origin = rayOrigin;
			envRay.direction = envDirection;
			vec3 attenuatedColor;
			if (
				envPdf > 0.0 &&
				isDirectionValid( envDirection, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, envRay, INFINITY, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float envMaterialPdf = bsdfResult( worldWo, envDirection, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( envMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					envPdf /= lightsDenom;
					float misWeight = misHeuristic( envPdf, envMaterialPdf );
					result = attenuatedColor * environmentIntensity * envColor * state.throughputColor * sampleColor * misWeight / envPdf;

				}

			}

		}

		// Function changed to have a single return statement to potentially help with crashes on Mac OS.
		// See issue #470
		return result;

	}

`,Ki=`

	#define SKIP_SURFACE 0
	#define HIT_SURFACE 1
	int getSurfaceRecord(
		Material material, SurfaceHit surfaceHit, sampler2DArray attributesArray,
		float accumulatedRoughness,
		inout SurfaceRecord surf
	) {

		if ( material.fogVolume ) {

			vec3 normal = vec3( 0, 0, 1 );

			SurfaceRecord fogSurface;
			fogSurface.volumeParticle = true;
			fogSurface.color = material.color;
			fogSurface.emission = material.emissiveIntensity * material.emissive;
			fogSurface.normal = normal;
			fogSurface.faceNormal = normal;
			fogSurface.clearcoatNormal = normal;

			surf = fogSurface;
			return HIT_SURFACE;

		}

		// uv coord for textures
		vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
		vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

		// albedo
		vec4 albedo = vec4( material.color, material.opacity );
		if ( material.map != - 1 ) {

			vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
			albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

		}

		if ( material.vertexColors ) {

			albedo *= vertexColor;

		}

		// alphaMap
		if ( material.alphaMap != - 1 ) {

			albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

		}

		// possibly skip this sample if it's transparent, alpha test is enabled, or we hit the wrong material side
		// and it's single sided.
		// - alpha test is disabled when it === 0
		// - the material sidedness test is complicated because we want light to pass through the back side but still
		// be able to see the front side. This boolean checks if the side we hit is the front side on the first ray
		// and we're rendering the other then we skip it. Do the opposite on subsequent bounces to get incoming light.
		float alphaTest = material.alphaTest;
		bool useAlphaTest = alphaTest != 0.0;
		if (
			// material sidedness
			material.side != 0.0 && surfaceHit.side != material.side

			// alpha test
			|| useAlphaTest && albedo.a < alphaTest

			// opacity
			|| material.transparent && ! useAlphaTest && albedo.a < rand( 3 )
		) {

			return SKIP_SURFACE;

		}

		// fetch the interpolated smooth normal
		vec3 normal = normalize( textureSampleBarycoord(
			attributesArray,
			ATTR_NORMAL,
			surfaceHit.barycoord,
			surfaceHit.faceIndices.xyz
		).xyz );

		// roughness
		float roughness = material.roughness;
		if ( material.roughnessMap != - 1 ) {

			vec3 uvPrime = material.roughnessMapTransform * vec3( uv, 1 );
			roughness *= texture2D( textures, vec3( uvPrime.xy, material.roughnessMap ) ).g;

		}

		// metalness
		float metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
			metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

		}

		// emission
		vec3 emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			vec3 uvPrime = material.emissiveMapTransform * vec3( uv, 1 );
			emission *= texture2D( textures, vec3( uvPrime.xy, material.emissiveMap ) ).xyz;

		}

		// transmission
		float transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
			transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

		}

		// normal
		if ( material.flatShading ) {

			// if we're rendering a flat shaded object then use the face normals - the face normal
			// is provided based on the side the ray hits the mesh so flip it to align with the
			// interpolated vertex normals.
			normal = surfaceHit.faceNormal * surfaceHit.side;

		}

		vec3 baseNormal = normal;
		if ( material.normalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( normal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, normal );

				vec3 uvPrime = material.normalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.normalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.normalScale;
				normal = vTBN * texNormal;

			}

		}

		normal *= surfaceHit.side;

		// clearcoat
		float clearcoat = material.clearcoat;
		if ( material.clearcoatMap != - 1 ) {

			vec3 uvPrime = material.clearcoatMapTransform * vec3( uv, 1 );
			clearcoat *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatMap ) ).r;

		}

		// clearcoatRoughness
		float clearcoatRoughness = material.clearcoatRoughness;
		if ( material.clearcoatRoughnessMap != - 1 ) {

			vec3 uvPrime = material.clearcoatRoughnessMapTransform * vec3( uv, 1 );
			clearcoatRoughness *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatRoughnessMap ) ).g;

		}

		// clearcoatNormal
		vec3 clearcoatNormal = baseNormal;
		if ( material.clearcoatNormalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( clearcoatNormal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );

				vec3 uvPrime = material.clearcoatNormalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.clearcoatNormalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.clearcoatNormalScale;
				clearcoatNormal = vTBN * texNormal;

			}

		}

		clearcoatNormal *= surfaceHit.side;

		// sheenColor
		vec3 sheenColor = material.sheenColor;
		if ( material.sheenColorMap != - 1 ) {

			vec3 uvPrime = material.sheenColorMapTransform * vec3( uv, 1 );
			sheenColor *= texture2D( textures, vec3( uvPrime.xy, material.sheenColorMap ) ).rgb;

		}

		// sheenRoughness
		float sheenRoughness = material.sheenRoughness;
		if ( material.sheenRoughnessMap != - 1 ) {

			vec3 uvPrime = material.sheenRoughnessMapTransform * vec3( uv, 1 );
			sheenRoughness *= texture2D( textures, vec3( uvPrime.xy, material.sheenRoughnessMap ) ).a;

		}

		// iridescence
		float iridescence = material.iridescence;
		if ( material.iridescenceMap != - 1 ) {

			vec3 uvPrime = material.iridescenceMapTransform * vec3( uv, 1 );
			iridescence *= texture2D( textures, vec3( uvPrime.xy, material.iridescenceMap ) ).r;

		}

		// iridescence thickness
		float iridescenceThickness = material.iridescenceThicknessMaximum;
		if ( material.iridescenceThicknessMap != - 1 ) {

			vec3 uvPrime = material.iridescenceThicknessMapTransform * vec3( uv, 1 );
			float iridescenceThicknessSampled = texture2D( textures, vec3( uvPrime.xy, material.iridescenceThicknessMap ) ).g;
			iridescenceThickness = mix( material.iridescenceThicknessMinimum, material.iridescenceThicknessMaximum, iridescenceThicknessSampled );

		}

		iridescence = iridescenceThickness == 0.0 ? 0.0 : iridescence;

		// specular color
		vec3 specularColor = material.specularColor;
		if ( material.specularColorMap != - 1 ) {

			vec3 uvPrime = material.specularColorMapTransform * vec3( uv, 1 );
			specularColor *= texture2D( textures, vec3( uvPrime.xy, material.specularColorMap ) ).rgb;

		}

		// specular intensity
		float specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != - 1 ) {

			vec3 uvPrime = material.specularIntensityMapTransform * vec3( uv, 1 );
			specularIntensity *= texture2D( textures, vec3( uvPrime.xy, material.specularIntensityMap ) ).a;

		}

		surf.volumeParticle = false;

		surf.faceNormal = surfaceHit.faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.color = albedo.rgb;
		surf.emission = emission;

		surf.ior = material.ior;
		surf.transmission = transmission;
		surf.thinFilm = material.thinFilm;
		surf.attenuationColor = material.attenuationColor;
		surf.attenuationDistance = material.attenuationDistance;

		surf.clearcoatNormal = clearcoatNormal;
		surf.clearcoat = clearcoat;

		surf.sheen = material.sheen;
		surf.sheenColor = sheenColor;

		surf.iridescence = iridescence;
		surf.iridescenceIor = material.iridescenceIor;
		surf.iridescenceThickness = iridescenceThickness;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// apply perceptual roughness factor from gltf. sheen perceptual roughness is
		// applied by its brdf function
		// https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#microfacet-surfaces
		surf.roughness = roughness * roughness;
		surf.clearcoatRoughness = clearcoatRoughness * clearcoatRoughness;
		surf.sheenRoughness = sheenRoughness;

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = surfaceHit.side == 1.0 || transmission == 0.0;
		surf.eta = material.thinFilm || surf.frontFace ? 1.0 / material.ior : material.ior;
		surf.f0 = iorRatioToF0( surf.eta );

		// Compute the filtered roughness value to use during specular reflection computations.
		// The accumulated roughness value is scaled by a user setting and a "magic value" of 5.0.
		// If we're exiting something transmissive then scale the factor down significantly so we can retain
		// sharp internal reflections
		surf.filteredRoughness = applyFilteredGlossy( surf.roughness, accumulatedRoughness );
		surf.filteredClearcoatRoughness = applyFilteredGlossy( surf.clearcoatRoughness, accumulatedRoughness );

		// get the normal frames
		surf.normalBasis = getBasisFromNormal( surf.normal );
		surf.normalInvBasis = inverse( surf.normalBasis );

		surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal );
		surf.clearcoatInvBasis = inverse( surf.clearcoatBasis );

		return HIT_SURFACE;

	}
`,Zi=`

	struct Ray {

		vec3 origin;
		vec3 direction;

	};

	struct SurfaceHit {

		uvec4 faceIndices;
		vec3 barycoord;
		vec3 faceNormal;
		float side;
		float dist;

	};

	struct RenderState {

		bool firstRay;
		bool transmissiveRay;
		bool isShadowRay;
		float accumulatedRoughness;
		int transmissiveTraversals;
		int traversals;
		uint depth;
		vec3 throughputColor;
		Material fogMaterial;

	};

	RenderState initRenderState() {

		RenderState result;
		result.firstRay = true;
		result.transmissiveRay = true;
		result.isShadowRay = false;
		result.accumulatedRoughness = 0.0;
		result.transmissiveTraversals = 0;
		result.traversals = 0;
		result.throughputColor = vec3( 1.0 );
		result.depth = 0u;
		result.fogMaterial.fogVolume = false;
		return result;

	}

`,Ji=`

	#define NO_HIT 0
	#define SURFACE_HIT 1
	#define LIGHT_HIT 2
	#define FOG_HIT 3

	// Passing the global variable 'lights' into this function caused shader program errors.
	// So global variables like 'lights' and 'bvh' were moved out of the function parameters.
	// For more information, refer to: https://github.com/gkjohnson/three-gpu-pathtracer/pull/457
	int traceScene(
		Ray ray, Material fogMaterial, inout SurfaceHit surfaceHit
	) {

		int result = NO_HIT;
		bool hit = bvhIntersectFirstHit( bvh, ray.origin, ray.direction, surfaceHit.faceIndices, surfaceHit.faceNormal, surfaceHit.barycoord, surfaceHit.side, surfaceHit.dist );

		#if FEATURE_FOG

		if ( fogMaterial.fogVolume ) {

			// offset the distance so we don't run into issues with particles on the same surface
			// as other objects
			float particleDist = intersectFogVolume( fogMaterial, rand( 1 ) );
			if ( particleDist + RAY_OFFSET < surfaceHit.dist ) {

				surfaceHit.side = 1.0;
				surfaceHit.faceNormal = normalize( - ray.direction );
				surfaceHit.dist = particleDist;
				return FOG_HIT;

			}

		}

		#endif

		if ( hit ) {

			result = SURFACE_HIT;

		}

		return result;

	}

`;class es extends Le{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3},uniforms:{resolution:{value:new ye},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new Qa},cameraWorldMatrix:{value:new ie},invProjectionMatrix:{value:new ie},bvh:{value:new ga},attributesArray:{value:new li},materialIndexAttribute:{value:new lr},materials:{value:new mi},textures:{value:new kt().texture},lights:{value:new oi},iesProfiles:{value:new kt(360,180,{type:ae,wrapS:fe,wrapT:fe}).texture},environmentIntensity:{value:1},environmentRotation:{value:new ie},envMapInfo:{value:new Ja},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new ie},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new wi},stratifiedOffsetTexture:{value:new Ci(64,1)}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vec4 mvPosition = vec4( position, 1.0 );
					mvPosition = modelViewMatrix * mvPosition;
					gl_Position = projectionMatrix * mvPosition;

					vUv = uv;

				}

			`,fragmentShader:`
				#define RAY_OFFSET 1e-4
				#define INFINITY 1e20

				precision highp isampler2D;
				precision highp usampler2D;
				precision highp sampler2DArray;
				vec4 envMapTexelToLinear( vec4 a ) { return a; }
				#include <common>

				// bvh intersection
				${ba}
				${Ta}
				${ya}

				// uniform structs
				${Ai}
				${Pi}
				${Fi}
				${Di}
				${Ei}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${Li}

				#elif RANDOM_TYPE == 1 	// Sobol

					${zt}
					${dr}
					${$a}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${zt}

					// Using the sobol functions seems to break the the compiler on MacOS
					// - specifically the "sobolReverseBits" function.
					uint sobolPixelIndex = 0u;
					uint sobolPathIndex = 0u;
					uint sobolBounceIndex = 0u;

					#define rand(v) pcgRand()
					#define rand2(v) pcgRand2()
					#define rand3(v) pcgRand3()
					#define rand4(v) pcgRand4()

				#endif

				// common
				${Wi}
				${Ni}
				${pr}
				${Bi}
				${Hi}

				// environment
				uniform EquirectHdrInfo envMapInfo;
				uniform mat4 environmentRotation;
				uniform float environmentIntensity;

				// lighting
				uniform sampler2DArray iesProfiles;
				uniform LightsInfo lights;

				// background
				uniform float backgroundBlur;
				uniform float backgroundAlpha;
				#if FEATURE_BACKGROUND_MAP

				uniform sampler2D backgroundMap;
				uniform mat4 backgroundRotation;
				uniform float backgroundIntensity;

				#endif

				// camera
				uniform mat4 cameraWorldMatrix;
				uniform mat4 invProjectionMatrix;
				#if FEATURE_DOF

				uniform PhysicalCamera physicalCamera;

				#endif

				// geometry
				uniform sampler2DArray attributesArray;
				uniform usampler2D materialIndexAttribute;
				uniform sampler2D materials;
				uniform sampler2DArray textures;
				uniform BVH bvh;

				// path tracer
				uniform int bounces;
				uniform int transmissiveBounces;
				uniform float filterGlossyFactor;
				uniform int seed;

				// image
				uniform vec2 resolution;
				uniform float opacity;

				varying vec2 vUv;

				// globals
				mat3 envRotation3x3;
				mat3 invEnvRotation3x3;
				float lightsDenom;

				// sampling
				${zi}
				${ki}
				${Oi}

				${ji}
				${Gi}
				${$i}
				${qi}
				${Vi}
				${Ui}

				float applyFilteredGlossy( float roughness, float accumulatedRoughness ) {

					return clamp(
						max(
							roughness,
							accumulatedRoughness * filterGlossyFactor * 5.0 ),
						0.0,
						1.0
					);

				}

				vec3 sampleBackground( vec3 direction, vec2 uv ) {

					vec3 sampleDir = sampleHemisphere( direction, uv ) * 0.5 * backgroundBlur;

					#if FEATURE_BACKGROUND_MAP

					sampleDir = normalize( mat3( backgroundRotation ) * direction + sampleDir );
					return backgroundIntensity * sampleEquirectColor( backgroundMap, sampleDir );

					#else

					sampleDir = normalize( envRotation3x3 * direction + sampleDir );
					return environmentIntensity * sampleEquirectColor( envMapInfo.map, sampleDir );

					#endif

				}

				${Zi}
				${Xi}
				${Ji}
				${Yi}
				${Qi}
				${Ki}

				void main() {

					// init
					rng_initialize( gl_FragCoord.xy, seed );
					sobolPixelIndex = ( uint( gl_FragCoord.x ) << 16 ) | uint( gl_FragCoord.y );
					sobolPathIndex = uint( seed );

					// get camera ray
					Ray ray = getCameraRay();

					// inverse environment rotation
					envRotation3x3 = mat3( environmentRotation );
					invEnvRotation3x3 = inverse( envRotation3x3 );
					lightsDenom =
						( environmentIntensity == 0.0 || envMapInfo.totalSum == 0.0 ) && lights.count != 0u ?
							float( lights.count ) :
							float( lights.count + 1u );

					// final color
					gl_FragColor = vec4( 0, 0, 0, 1 );

					// surface results
					SurfaceHit surfaceHit;
					ScatterRecord scatterRec;

					// path tracing state
					RenderState state = initRenderState();
					state.transmissiveTraversals = transmissiveBounces;
					#if FEATURE_FOG

					state.fogMaterial.fogVolume = bvhIntersectFogVolumeHit(
						ray.origin, - ray.direction,
						materialIndexAttribute, materials,
						state.fogMaterial
					);

					#endif

					for ( int i = 0; i < bounces; i ++ ) {

						sobolBounceIndex ++;

						state.depth ++;
						state.traversals = bounces - i;
						state.firstRay = i == 0 && state.transmissiveTraversals == transmissiveBounces;

						int hitType = traceScene( ray, state.fogMaterial, surfaceHit );

						// check if we intersect any lights and accumulate the light contribution
						// TODO: we can add support for light surface rendering in the else condition if we
						// add the ability to toggle visibility of the the light
						if ( ! state.firstRay && ! state.transmissiveRay ) {

							LightRecord lightRec;
							float lightDist = hitType == NO_HIT ? INFINITY : surfaceHit.dist;
							for ( uint i = 0u; i < lights.count; i ++ ) {

								if (
									intersectLightAtIndex( lights.tex, ray.origin, ray.direction, i, lightRec ) &&
									lightRec.dist < lightDist
								) {

									#if FEATURE_MIS

									// weight the contribution
									// NOTE: Only area lights are supported for forward sampling and can be hit
									float misWeight = misHeuristic( scatterRec.pdf, lightRec.pdf / lightsDenom );
									gl_FragColor.rgb += lightRec.emission * state.throughputColor * misWeight;

									#else

									gl_FragColor.rgb += lightRec.emission * state.throughputColor;

									#endif

								}

							}

						}

						if ( hitType == NO_HIT ) {

							if ( state.firstRay || state.transmissiveRay ) {

								gl_FragColor.rgb += sampleBackground( ray.direction, rand2( 2 ) ) * state.throughputColor;
								gl_FragColor.a = backgroundAlpha;

							} else {

								#if FEATURE_MIS

								// get the PDF of the hit envmap point
								vec3 envColor;
								float envPdf = sampleEquirect( envRotation3x3 * ray.direction, envColor );
								envPdf /= lightsDenom;

								// and weight the contribution
								float misWeight = misHeuristic( scatterRec.pdf, envPdf );
								gl_FragColor.rgb += environmentIntensity * envColor * state.throughputColor * misWeight;

								#else

								gl_FragColor.rgb +=
									environmentIntensity *
									sampleEquirectColor( envMapInfo.map, envRotation3x3 * ray.direction ) *
									state.throughputColor;

								#endif

							}
							break;

						}

						uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
						Material material = readMaterialInfo( materials, materialIndex );

						#if FEATURE_FOG

						if ( hitType == FOG_HIT ) {

							material = state.fogMaterial;
							state.accumulatedRoughness += 0.2;

						} else if ( material.fogVolume ) {

							state.fogMaterial = material;
							state.fogMaterial.fogVolume = surfaceHit.side == 1.0;

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );
							continue;

						}

						#endif

						// early out if this is a matte material
						if ( material.matte && state.firstRay ) {

							gl_FragColor = vec4( 0.0 );
							break;

						}

						// if we've determined that this is a shadow ray and we've hit an item with no shadow casting
						// then skip it
						if ( ! material.castShadow && state.isShadowRay ) {

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						SurfaceRecord surf;
						if (
							getSurfaceRecord(
								material, surfaceHit, attributesArray, state.accumulatedRoughness,
								surf
							) == SKIP_SURFACE
						) {

							// only allow a limited number of transparency discards otherwise we could
							// crash the context with too long a loop.
							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						scatterRec = bsdfSample( - ray.direction, surf );
						state.isShadowRay = scatterRec.specularPdf < rand( 4 );

						bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0;
						vec3 hitPoint = stepRayOrigin( ray.origin, ray.direction, isBelowSurface ? - surf.faceNormal : surf.faceNormal, surfaceHit.dist );

						// next event estimation
						#if FEATURE_MIS

						gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );

						#endif

						// accumulate a roughness value to offset diffuse, specular, diffuse rays that have high contribution
						// to a single pixel resulting in fireflies
						// TODO: handle transmissive surfaces
						if ( ! surf.volumeParticle && ! isBelowSurface ) {

							// determine if this is a rough normal or not by checking how far off straight up it is
							vec3 halfVector = normalize( - ray.direction + scatterRec.direction );
							state.accumulatedRoughness += max(
								sin( acosApprox( dot( halfVector, surf.normal ) ) ),
								sin( acosApprox( dot( halfVector, surf.clearcoatNormal ) ) )
							);

							state.transmissiveRay = false;

						}

						// accumulate emissive color
						gl_FragColor.rgb += ( surf.emission * state.throughputColor );

						// skip the sample if our PDF or ray is impossible
						if ( scatterRec.pdf <= 0.0 || ! isDirectionValid( scatterRec.direction, surf.normal, surf.faceNormal ) ) {

							break;

						}

						// if we're bouncing around the inside a transmissive material then decrement
						// perform this separate from a bounce
						bool isTransmissiveRay = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal * surfaceHit.side ) < 0.0;
						if ( ( isTransmissiveRay || isBelowSurface ) && state.transmissiveTraversals > 0 ) {

							state.transmissiveTraversals --;
							i --;

						}

						//

						// handle throughput color transformation
						// attenuate the throughput color by the medium color
						if ( ! surf.frontFace ) {

							state.throughputColor *= transmissionAttenuation( surfaceHit.dist, surf.attenuationColor, surf.attenuationDistance );

						}

						#if FEATURE_RUSSIAN_ROULETTE

						// russian roulette path termination
						// https://www.arnoldrenderer.com/research/physically_based_shader_design_in_arnold.pdf
						uint minBounces = 3u;
						float depthProb = float( state.depth < minBounces );

						float rrProb = luminance( state.throughputColor * scatterRec.color / scatterRec.pdf );
						rrProb /= luminance( state.throughputColor );
						rrProb = sqrt( rrProb );
						rrProb = max( rrProb, depthProb );
						rrProb = min( rrProb, 1.0 );
						if ( rand( 8 ) > rrProb ) {

							break;

						}

						// perform sample clamping here to avoid bright pixels
						state.throughputColor *= min( 1.0 / rrProb, 20.0 );

						#endif

						// adjust the throughput and discard and exit if we find discard the sample if there are any NaNs
						state.throughputColor *= scatterRec.color / scatterRec.pdf;
						if ( any( isnan( state.throughputColor ) ) || any( isinf( state.throughputColor ) ) ) {

							break;

						}

						//

						// prepare for next ray
						ray.direction = scatterRec.direction;
						ray.origin = hitPoint;

					}

					gl_FragColor.a *= opacity;

					#if DEBUG_MODE == 1

					// output the number of rays checked in the path and number of
					// transmissive rays encountered.
					gl_FragColor.rgb = vec3(
						float( state.depth ),
						transmissiveBounces - state.transmissiveTraversals,
						0.0
					);
					gl_FragColor.a = 1.0;

					#endif

				}

			`}),this.setValues(e)}}function*ts(){const{_renderer:a,_fsQuad:e,_blendQuad:t,_primaryTarget:r,_blendTargets:s,_sobolTarget:o,_subframe:i,alpha:l,material:c}=this,h=new Re,d=new Re,u=t.material;let[n,x]=s;for(;;){l?(u.opacity=this._opacityFactor/(this.samples+1),c.blending=xe,c.opacity=1):(c.opacity=this._opacityFactor/(this.samples+1),c.blending=ar);const[m,p,f,g]=i,v=r.width,b=r.height;c.resolution.set(v*f,b*g),c.sobolTexture=o.texture,c.stratifiedTexture.init(20,c.bounces+c.transmissiveBounces+5),c.stratifiedTexture.next(),c.seed++;const w=this.tiles.x||1,C=this.tiles.y||1,N=w*C,y=Math.ceil(v*f),_=Math.ceil(b*g),I=Math.floor(m*v),R=Math.floor(p*b),A=Math.ceil(y/w),M=Math.ceil(_/C);for(let T=0;T<C;T++)for(let S=0;S<w;S++){const F=a.getRenderTarget(),k=a.autoClear,Q=a.getScissorTest();a.getScissor(h),a.getViewport(d);let O=S,H=T;if(!this.stableTiles){const $=this._currentTile%(w*C);O=$%w,H=~~($/w),this._currentTile=$+1}const B=C-H-1;r.scissor.set(I+O*A,R+B*M,Math.min(A,y-O*A),Math.min(M,_-B*M)),r.viewport.set(I,R,y,_),a.setRenderTarget(r),a.setScissorTest(!0),a.autoClear=!1,e.render(a),a.setViewport(d),a.setScissor(h),a.setScissorTest(Q),a.setRenderTarget(F),a.autoClear=k,l&&(u.target1=n.texture,u.target2=r.texture,a.setRenderTarget(x),t.render(a),a.setRenderTarget(F)),this.samples+=1/N,S===w-1&&T===C-1&&(this.samples=Math.round(this.samples)),yield}[n,x]=[x,n]}}const Nt=new he;class Bt{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new ye(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new Re(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new be(new es),this._blendQuad=new be(new Ga),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Ya().generate(e),this._primaryTarget=new Fe(1,1,{format:L,type:V,magFilter:D,minFilter:D}),this._blendTargets=[new Fe(1,1,{format:L,type:V,magFilter:D,minFilter:D}),new Fe(1,1,{format:L,type:V,magFilter:D,minFilter:D})],this._compileFunction=()=>{const t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){const{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let r=0;e.projectionMatrix.elements[15]>0&&(r=1),e.isEquirectCamera&&(r=2),t.setDefine("CAMERA_TYPE",r),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){const{_renderer:e,_primaryTarget:t,_blendTargets:r}=this,s=e.getRenderTarget(),o=e.getClearAlpha();e.getClearColor(Nt),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(Nt,o),e.setRenderTarget(s),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=ts.call(this)),this._task.next())}}const ve=new ye,Ht=new ye,Ne=new Ur,Be=new he;class rs extends J{constructor(e=512,t=512){super(new Float32Array(e*t*4),e,t,L,V,ir,ce,fe,re,re),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;const{data:e,width:t,height:r}=this.image;for(let s=0;s<t;s++)for(let o=0;o<r;o++){Ht.set(t,r),ve.set(s/t,o/r),ve.x-=.5,ve.y=1-ve.y,Ne.theta=ve.x*2*Math.PI,Ne.phi=ve.y*Math.PI,Ne.radius=1,this.generationCallback(Ne,ve,Ht,Be);const l=4*(o*t+s);e[l+0]=Be.r,e[l+1]=Be.g,e[l+2]=Be.b,e[l+3]=1}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}}const Wt=new q;class as extends rs{constructor(e=512){super(e,e),this.topColor=new he().set(16777215),this.bottomColor=new he().set(0),this.exponent=2,this.generationCallback=(t,r,s,o)=>{Wt.setFromSpherical(t);const i=Wt.y*.5+.5;o.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}}class is extends We{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform float opacity;
				varying vec2 vUv;

				vec4 clampedTexelFatch( sampler2D map, ivec2 px, int lod ) {

					vec4 res = texelFetch( map, ivec2( px.x, px.y ), 0 );

					#if defined( TONE_MAPPING )

					res.xyz = toneMapping( res.xyz );

					#endif

			  		return linearToOutputTexel( res );

				}

				void main() {

					vec2 size = vec2( textureSize( map, 0 ) );
					vec2 pxUv = vUv * size;
					vec2 pxCurr = floor( pxUv );
					vec2 pxFrac = fract( pxUv ) - 0.5;
					vec2 pxOffset;
					pxOffset.x = pxFrac.x > 0.0 ? 1.0 : - 1.0;
					pxOffset.y = pxFrac.y > 0.0 ? 1.0 : - 1.0;

					vec2 pxNext = clamp( pxOffset + pxCurr, vec2( 0.0 ), size - 1.0 );
					vec2 alpha = abs( pxFrac );

					vec4 p1 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxCurr.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxCurr.y ), 0 ),
						alpha.x
					);

					vec4 p2 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxNext.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxNext.y ), 0 ),
						alpha.x
					);

					gl_FragColor = mix( p1, p2, alpha.y );
					gl_FragColor.a *= opacity;
					#include <premultiplied_alpha_fragment>

				}
			`}),this.setValues(e)}}class ss extends We{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`
				#define ENVMAP_TYPE_CUBE_UV

				uniform samplerCube envMap;
				uniform float flipEnvMap;
				varying vec2 vUv;

				#include <common>
				#include <cube_uv_reflection_fragment>

				${pr}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}}class Lt{constructor(e){this._renderer=e,this._quad=new be(new ss)}generate(e,t=null,r=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");const s=e.images[0],o=this._renderer,i=this._quad;t===null&&(t=4*s.height),r===null&&(r=2*s.height);const l=new Fe(t,r,{type:V,colorSpace:s.colorSpace}),c=s.height,h=Math.log2(c)-2,d=1/c,u=1/(3*Math.max(Math.pow(2,h),112));i.material.defines.CUBEUV_MAX_MIP=`${h}.0`,i.material.defines.CUBEUV_TEXEL_WIDTH=u,i.material.defines.CUBEUV_TEXEL_HEIGHT=d,i.material.uniforms.envMap.value=e,i.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,i.material.needsUpdate=!0;const n=o.getRenderTarget(),x=o.autoClear;o.autoClear=!0,o.setRenderTarget(l),i.render(o),o.setRenderTarget(n),o.autoClear=x;const m=new Uint16Array(t*r*4),p=new Float32Array(t*r*4);o.readRenderTargetPixels(l,0,0,t,r,p),l.dispose();for(let g=0,v=p.length;g<v;g++)m[g]=ne.toHalfFloat(p[g]);const f=new J(m,t,r,L,ae);return f.minFilter=Vr,f.magFilter=re,f.wrapS=ce,f.wrapT=ce,f.mapping=ir,f.needsUpdate=!0,f}dispose(){this._quad.dispose()}}function os(a){return a.extensions.get("EXT_float_blend")}const _e=new ye;class ns{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){this._renderer=e,this._generator=new Va,this._pathTracer=new Bt(e),this._queueReset=!1,this._clock=new Gr,this._compilePromise=null,this._lowResPathTracer=new Bt(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new be(new is({map:null,transparent:!0,blending:xe,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new ye(1024,1024),this.rasterizeSceneCallback=(t,r)=>{this._renderer.render(t,r)},this.renderToCanvasCallback=(t,r,s)=>{const o=r.autoClear;r.autoClear=!1,s.render(r),r.autoClear=o},this.setScene(new sr,new tr)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,r={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();const s=this._generator;if(s.setObjects(e),this._buildAsync)return s.generateAsync(r.onProgress).then(o=>this._updateFromResults(e,t,o));{const o=s.generate();return this._updateFromResults(e,t,o)}}setSceneAsync(...e){this._buildAsync=!0;const t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){const e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){const e=this._pathTracer.material,t=this._renderer,r=this._materials,s=this.textureSize,o=fi(r);e.textures.setTextures(t,o,s.x,s.y),e.materials.updateFrom(r,o),this.reset()}updateLights(){const e=this.scene,t=this._renderer,r=this._pathTracer.material,s=hi(e),o=ui(s);r.lights.updateFrom(s,o),r.iesProfiles.setTextures(t,o),this.reset()}updateEnvironment(){const e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new as(16);const r=this._colorBackground;r.topColor.equals(e.background)||(r.topColor.set(e.background),r.bottomColor.set(e.background),r.update()),t.backgroundMap=r,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){const r=new Lt(this._renderer).generate(e.background);this._internalBackground=r,t.backgroundMap=r,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment)if(e.environment!==null)if(e.environment.isCubeTexture){const r=new Lt(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(r)}else t.envMapInfo.updateFrom(e.environment);else t.environmentIntensity=0;this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,r){const{materials:s,geometry:o,bvh:i,bvhChanged:l}=r;this._materials=s;const h=this._pathTracer.material;return l&&(h.bvh.updateFrom(i),h.attributesArray.updateFrom(o.attributes.normal,o.attributes.tangent,o.attributes.uv,o.attributes.color),h.materialIndexAttribute.updateFrom(o.attributes.materialIndex)),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),r}renderSample(){const e=this._lowResPathTracer,t=this._pathTracer,r=this._renderer,s=this._clock,o=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,o.material.opacity=0,s.start());const i=s.getDelta()*1e3,l=s.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=l&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!os(r),e.alpha=t.alpha,this.renderToCanvas){const c=this._renderer,h=this.minSamples;if(l>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?o.material.opacity=Math.min(o.material.opacity+i/this.fadeDuration,1):o.material.opacity=1),!this.enablePathTracing||this.samples<h||o.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());const d=o.material.opacity;o.material.opacity=1-o.material.opacity,o.material.map=e.target.texture,o.render(c),o.material.opacity=d}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&o.material.opacity>0&&(o.material.opacity<1&&(o.material.blending=this.dynamicLowRes?qr:ar),o.material.map=t.target.texture,this.renderToCanvasCallback(t.target,c,o),o.material.blending=xe)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._renderQuad.dispose(),this._renderQuad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(_e);const e=Math.floor(this.renderScale*_e.x),t=Math.floor(this.renderScale*_e.y);if(this._pathTracer.getSize(_e),_e.x!==e||_e.y!==t){const r=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*r),Math.floor(t*r))}}}}class ls extends Le{constructor(e){super({blending:xe,transparent:!1,depthWrite:!1,depthTest:!1,defines:{USE_SLIDER:0},uniforms:{sigma:{value:5},threshold:{value:.03},kSigma:{value:1},map:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}

			`,fragmentShader:`

				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
				//  Copyright (c) 2018-2019 Michele Morrone
				//  All rights reserved.
				//
				//  https://michelemorrone.eu - https://BrutPitt.com
				//
				//  me@michelemorrone.eu - brutpitt@gmail.com
				//  twitter: @BrutPitt - github: BrutPitt
				//
				//  https://github.com/BrutPitt/glslSmartDeNoise/
				//
				//  This software is distributed under the terms of the BSD 2-Clause license
				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

				uniform sampler2D map;

				uniform float sigma;
				uniform float threshold;
				uniform float kSigma;
				uniform float opacity;

				varying vec2 vUv;

				#define INV_SQRT_OF_2PI 0.39894228040143267793994605993439
				#define INV_PI 0.31830988618379067153776752674503

				// Parameters:
				//	 sampler2D tex	 - sampler image / texture
				//	 vec2 uv		   - actual fragment coord
				//	 float sigma  >  0 - sigma Standard Deviation
				//	 float kSigma >= 0 - sigma coefficient
				//		 kSigma * sigma  -->  radius of the circular kernel
				//	 float threshold   - edge sharpening threshold
				vec4 smartDeNoise( sampler2D tex, vec2 uv, float sigma, float kSigma, float threshold ) {

					float radius = round( kSigma * sigma );
					float radQ = radius * radius;

					float invSigmaQx2 = 0.5 / ( sigma * sigma );
					float invSigmaQx2PI = INV_PI * invSigmaQx2;

					float invThresholdSqx2 = 0.5 / ( threshold * threshold );
					float invThresholdSqrt2PI = INV_SQRT_OF_2PI / threshold;

					vec4 centrPx = texture2D( tex, uv );
					centrPx.rgb *= centrPx.a;

					float zBuff = 0.0;
					vec4 aBuff = vec4( 0.0 );
					vec2 size = vec2( textureSize( tex, 0 ) );

					vec2 d;
					for ( d.x = - radius; d.x <= radius; d.x ++ ) {

						float pt = sqrt( radQ - d.x * d.x );

						for ( d.y = - pt; d.y <= pt; d.y ++ ) {

							float blurFactor = exp( - dot( d, d ) * invSigmaQx2 ) * invSigmaQx2PI;

							vec4 walkPx = texture2D( tex, uv + d / size );
							walkPx.rgb *= walkPx.a;

							vec4 dC = walkPx - centrPx;
							float deltaFactor = exp( - dot( dC.rgba, dC.rgba ) * invThresholdSqx2 ) * invThresholdSqrt2PI * blurFactor;

							zBuff += deltaFactor;
							aBuff += deltaFactor * walkPx;

						}

					}

					return aBuff / zBuff;

				}

				void main() {

					gl_FragColor = smartDeNoise( map, vec2( vUv.x, vUv.y ), sigma, kSigma, threshold );
					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <premultiplied_alpha_fragment>

					gl_FragColor.a *= opacity;

				}

			`}),this.setValues(e)}}const cs=300,us=512,fs=4;class hs{constructor(e={}){this.lastChange=-1/0,this.resumeAt=-1/0,this.pendingReset=!0,this.last="raster",this.traceStart=null,this.traceStartSamples=0,this.traceTime=0,this.lastTraceFrame=null,this.onInvalidate=e.onInvalidate,this.idleMs=e.idleMs??cs,this.sampleCap=Math.max(1,Math.floor(e.sampleCap??us))}invalidate(e,t={}){var r;this.lastChange=e,this.resumeAt=t.immediate?Math.max(this.resumeAt,e):e+this.idleMs,this.pendingReset=!0,this.traceStart=null,this.traceTime=0,this.lastTraceFrame=null,(r=this.onInvalidate)==null||r.call(this)}consumeReset(){const e=this.pendingReset;return this.pendingReset=!1,e}idleFor(e){return e-this.lastChange}decide(e){const t=this.decideInner(e);return t==="trace"?(this.traceStart===null?(this.traceStart=e.now,this.traceStartSamples=this.pendingReset?0:e.samples):this.lastTraceFrame!==null&&(this.traceTime+=e.now-this.lastTraceFrame),this.lastTraceFrame=e.now):this.lastTraceFrame=null,this.last=t,t}decideInner({now:e,ready:t,blocked:r,hidden:s,samples:o}){return!t||r||e<this.resumeAt?"raster":s?this.last==="raster"?"raster":"present":this.pendingReset?"trace":o>=this.sampleCap?"present":"trace"}get lastAction(){return this.last}samplesPerSecond(e){return this.traceStart===null||this.traceTime<=0?null:Math.max(0,(e-this.traceStartSamples)*1e3/this.traceTime)}}const ds=(a,e)=>a==="trace"?!0:a==="present"?!1:e.ready&&!e.blocked&&!e.hidden,Ut=(a,e=fs)=>e<=0?1:Math.min(Math.max(a/e,0),1),ms=a=>a<16?5:a<64?3:a<256?1.6:.5,ps=(a,e)=>{const t=new Worker(new URL(""+new URL("worker-CNz_j-9Q.js",import.meta.url).href,import.meta.url),{type:"module"});let r=null;return{promise:new Promise((i,l)=>{r=l;const c=a.getAttribute("position"),h=a.getIndex();if(!h){l(new Error("BVH worker needs an indexed geometry"));return}const d=c.array,u=h.array;t.onerror=m=>{t.terminate(),l(new Error(`BVH worker failed: ${m.message||"could not start"}`))},t.onmessage=m=>{var g,v;const p=m.data;if(p.type==="progress"){(g=e.onProgress)==null||g.call(e,p.progress);return}if(t.terminate(),p.type==="error"){l(new Error(p.message));return}c.array=p.position,c.needsUpdate=!0,p.serialized.index&&(h.array=p.serialized.index,h.needsUpdate=!0);const f=er.deserialize(p.serialized,a,{setIndex:!1});a.boundingBox=f.getBoundingBox(new $r),(v=e.onProgress)==null||v.call(e,1),i(f)};const n={position:d,index:u,strategy:e.strategy,maxLeafTris:e.maxLeafTris,indirect:e.indirect},x=[d.buffer,u.buffer].filter(m=>typeof SharedArrayBuffer>"u"||!(m instanceof SharedArrayBuffer));t.postMessage(n,x)}),cancel:()=>{t.terminate(),r==null||r(new Error("cancelled"))}}},gs=(a,e,t)=>{var o;const r=[],s=Object.keys(a).sort();for(const i of s){const l=a[i];if(!(l!=null&&l.isSolid)||l.visible===!1)continue;const c=(o=e(i))==null?void 0:o.geometry,h=c==null?void 0:c.positions;if(!h||h.length<9)continue;const d=Math.floor(h.length/3),u=c.indices&&c.indices.length>=3?c.indices:null,n=Math.floor(u?u.length/3:d/3);if(n===0)continue;const x=c.normals&&c.normals.length===h.length?c.normals:null,m=(t==null?void 0:t(i))??l.matrix,p=m&&m.length>=16?m:null;r.push({id:i,positions:h,normals:x,indices:u,matrix:p,vertexCount:d,triangleCount:n})}return r},vs=5e6,xs=8e6,bs=80,ys=80,Ze=a=>Math.ceil(Math.sqrt(Math.max(a,1))),Ts=(a,e,t,r={})=>{const s=r.maxTriangles??vs,o=r.maxVertices??xs,i=e*bs+a*ys,l=h=>`${(h/1e6).toFixed(1)}M`;let c=null;if(a===0)c="Nothing visible to trace";else if(a>s)c=`Model too large to path trace (${l(a)} triangles, limit ${l(s)})`;else if(e>o)c=`Model too large to path trace (${l(e)} vertices, limit ${l(o)})`;else{const h=a*2,d=Math.max(Ze(e),Ze(a),Ze(h*2));d>t&&(c=`Model exceeds the GPU texture limit (${d} > ${t})`)}return{triangles:a,vertices:e,gpuBytes:i,reason:c}},gr=a=>{let e=0,t=0;for(const r of a)e+=r.triangleCount,t+=r.indices?r.vertexCount:r.triangleCount*3;return{triangles:e,vertices:t}},ws=new ie,Vt=new Zt,Ss=async(a,e={})=>{var m,p,f,g;const{triangles:t,vertices:r}=gr(a),s=new Float32Array(r*3),o=new Float32Array(r*3),i=new Float32Array(r*4),l=r>65535?new Uint32Array(t*3):new Uint16Array(t*3),c=new Map,h=e.yieldEvery??25e4;let d=0,u=0,n=0;for(const v of a){if((m=e.isCancelled)!=null&&m.call(e))return null;const{positions:b,normals:w,indices:C,matrix:N}=v,y=N?ws.fromArray(N):null,_=y==null?void 0:y.elements;y&&Vt.getNormalMatrix(y);const I=Vt.elements,R=d,A=C?v.vertexCount:v.triangleCount*3;for(let M=0;M<A;M++){const T=M*3,S=(d+M)*3,F=b[T],k=b[T+1],Q=b[T+2];if(_?(s[S]=_[0]*F+_[4]*k+_[8]*Q+_[12],s[S+1]=_[1]*F+_[5]*k+_[9]*Q+_[13],s[S+2]=_[2]*F+_[6]*k+_[10]*Q+_[14]):(s[S]=F,s[S+1]=k,s[S+2]=Q),w){let O=w[T],H=w[T+1],B=w[T+2];if(_){const $=I[0]*O+I[3]*H+I[6]*B,U=I[1]*O+I[4]*H+I[7]*B,ee=I[2]*O+I[5]*H+I[8]*B,le=Math.hypot($,U,ee)||1;O=$/le,H=U/le,B=ee/le}o[S]=O,o[S+1]=H,o[S+2]=B}}if(C){const M=v.triangleCount*3;for(let T=0;T<M;T++)l[u*3+T]=C[T]+R}else{const M=v.triangleCount*3;for(let T=0;T<M;T++)l[u*3+T]=R+T}w||_s(s,o,l,u,v.triangleCount),d+=A,u+=v.triangleCount,c.set(v.id,[R,A]),n+=v.triangleCount,n>=h&&(n=0,(p=e.onProgress)==null||p.call(e,u/Math.max(t,1)),e.pause&&await e.pause())}if((f=e.isCancelled)!=null&&f.call(e))return null;(g=e.onProgress)==null||g.call(e,1);const x=new ue;return x.setAttribute("position",new W(s,3)),x.setAttribute("normal",new W(o,3)),x.setAttribute("tangent",new W(i,4)),x.setAttribute("uv",new W(i.subarray(0,r*2),2)),x.setAttribute("color",new W(i,4)),x.setIndex(new W(l,1)),{geometry:x,ranges:c,triangles:t,vertices:r}},_s=(a,e,t,r,s)=>{const o=new q,i=new q,l=new q;for(let c=r;c<r+s;c++){const h=t[c*3],d=t[c*3+1],u=t[c*3+2];o.fromArray(a,h*3),i.fromArray(a,d*3).sub(o),l.fromArray(a,u*3).sub(o),i.cross(l).normalize();for(const n of[h,d,u])i.toArray(e,n*3)}},Is=[1,.843,0],Rs=(()=>{const a=new he("#3b82f6");return[a.r,a.g,a.b]})(),Ms=[.6,.6,.6],Cs=a=>typeof a.opacity=="number"?a.opacity:a.transparent?.25:1,Gt=(a,e,t,r=null,s=()=>{},o=()=>{})=>{const i=new Set(t),l=new Map,c=[],h=new Map,d=new Map,u=[];let n=-1;const x=()=>(n<0&&(n=c.length,c.push(new gt({color:new he(...Fs),metalness:0,roughness:.85}))),n);for(const m of a){if(m===vr){h.set(m,x());continue}const p=e[m],f=i.has(m),g=(p==null?void 0:p.color)??Ms,v=f?Is:m===r?Rs:g,b=p!=null&&p.transparencyOverridden?void 0:o(m),w=jr(b),C=p?Cs(p):1,N=w==="opaque"?1:w==="transparent"&&C>=1-.001?b[0]:C,y=Yr(g[0],g[1],g[2]),_=(M,T)=>{const S=`${M[0].toFixed(3)},${M[1].toFixed(3)},${M[2].toFixed(3)}|${T.toFixed(2)}`;let F=l.get(S);if(F===void 0){const k=new gt({color:new he(M[0],M[1],M[2]),metalness:y.metalness,roughness:y.roughness,clearcoat:y.clearcoat,clearcoatRoughness:y.clearcoatRoughness,side:rr,transparent:T<.999,opacity:T});F=c.length,c.push(k),l.set(S,F)}return{key:S,index:F}},I=_(v,N).index;h.set(m,I),u.push(`${m}:${I}`);const R=v===g?s(m):void 0,A=v===g&&w!=="opaque"?b:void 0;if(R||A){const M=new Map,T=R?Math.floor(R.length/3):A.length;for(let S=0;S<T;S++){const F=R?R[3*S]:g[0],k=R?R[3*S+1]:g[1],Q=R?R[3*S+2]:g[2],O=A&&S<A.length?A[S]:N,H=`${F},${k},${Q}|${O}`;if(M.has(H))continue;const{index:B}=_([F,k,Q],O);M.set(H,B),u.push(`${m}/${H}:${B}`)}d.set(m,{base:g,baseOpacity:N,colors:R,opacities:A,materials:M})}}return{materials:c,bySolid:h,byFaceColor:d,key:`${Array.from(l.keys()).join("/")}#${u.join(";")}`}},qt=(a,e,t)=>{const r=t.materials.length<=255?new Uint8Array(a):new Uint16Array(a);return e.forEach(([s,o],i)=>{r.fill(t.bySolid.get(i)??0,s,s+o);const l=t.byFaceColor.get(i);if(!l)return;const{base:c,baseOpacity:h,colors:d,opacities:u,materials:n}=l,x=d?Math.floor(d.length/3):u?u.length:0,m=Math.min(o,x);for(let p=0;p<m;p++){const f=d?d[3*p]:c[0],g=d?d[3*p+1]:c[1],v=d?d[3*p+2]:c[2],b=u&&p<u.length?u[p]:h,w=n.get(`${f},${g},${v}|${b}`);w!==void 0&&(r[s+p]=w)}}),r},vr="__trace_ground__",As=(a,e="y")=>{const t=a.getCenter(new q),r=Math.max(a.getSize(new q).length()/2,.001);t[e]=a.min[e]-r*.002;const s=r*10,o=[[-s,0,-s],[-s,0,s],[s,0,s],[s,0,-s]],i=new Float32Array(o.flatMap(c=>{const[h,d,u]=Xr(c,e);return[t.x+h,t.y+d,t.z+u]})),l=new Float32Array(o.flatMap(()=>Qr(e)));return{id:vr,positions:i,normals:l,indices:[0,1,2,0,2,3],matrix:null,vertexCount:4,triangleCount:2}},Fs=[.012,.013,.018],Me=a=>{a==null||a.materials.forEach(e=>e.dispose())},Ps=(a,e,t="y")=>{let r=0;for(const s of a){for(let o=0;o<s.id.length;o++)r=r*31+s.id.charCodeAt(o)|0;if(r=r*31+s.triangleCount|0,s.matrix)for(let o=0;o<16;o++)r=r*31+Math.round(s.matrix[o]*1e3)|0}return`${e}:${a.length}:${r}:${t}`},Ds=(a,e)=>a.objects!==e.objects||a.modelToken!==e.modelToken||a.geometryVersion!==e.geometryVersion||a.loading!==e.loading||a.selectedIds!==e.selectedIds||a.upAxis!==e.upAxis?"check":a.highlightedId!==e.highlightedId?"highlight":null;class Es{constructor(){this.settled=null,this.installed=null,this.pending=null,this.nextToken=0}get pendingKey(){var e;return((e=this.pending)==null?void 0:e.key)??null}check(e){return this.pending?this.pending.key===e?"wait":e===this.settled?(this.pending=null,"restore"):"build":e===this.settled?"materials":"build"}start(e){return this.pending={key:e,token:++this.nextToken},this.nextToken}isCurrent(e){var t;return((t=this.pending)==null?void 0:t.token)===e}finish(e,t){return!this.pending||this.pending.token!==e?!1:(this.settled=this.pending.key,t&&(this.installed=this.pending.key),this.pending=null,!0)}fail(e,t){this.isCurrent(e)&&(t&&(this.installed=null),this.pending=null)}cancel(){this.pending=null}get settledIsInstalled(){return this.settled!==null&&this.settled===this.installed}}const $t=a=>{var e;return(e=it(a))==null?void 0:e.geometry.colors},jt=a=>{var e;return(e=it(a))==null?void 0:e.geometry.opacities},ks=1.25,Os=15e5,zs=250,Ns=1.6,Je=200,Bs=256,Hs=a=>{const e=r=>{try{r()}catch{}},t=a._pathTracer.material;for(const r in t.uniforms){const s=t.uniforms[r].value;s&&typeof s.dispose=="function"&&e(()=>s.dispose())}e(()=>t.dispose()),e(()=>a._pathTracer.dispose()),e(()=>a._lowResPathTracer.material.dispose()),e(()=>a._lowResPathTracer.dispose()),e(()=>a._quad.material.dispose()),e(()=>a._quad.dispose())},Ws=()=>{const a=new ls({transparent:!0,depthTest:!1,depthWrite:!1});return a.fragmentShader=a.fragmentShader.replace("gl_FragColor.a *= opacity;","gl_FragColor *= opacity;"),a.blending=or,a.blendSrc=xt,a.blendDst=bt,a.blendSrcAlpha=xt,a.blendDstAlpha=bt,a},Ls=a=>{const e=new ia(Bs,{type:ae}),t=ha();try{new sa(.1,100,e).update(a,t)}finally{da(t)}return e},Yt=(a,e)=>{const t=a.elements,r=e.elements;for(let s=0;s<16;s++)if(t[s]!==r[s])return!1;return!0},Gs=({renderRaster:a,onOwnFrame:e,sampleCap:t})=>{const r=vt(y=>y.gl),s=vt(y=>y.get),o=se(y=>{var _;return((_=y.gpuCapability)==null?void 0:_.maxTextureSize)??4096}),i=Y.useRef(new hs({sampleCap:t,onInvalidate:()=>s().invalidate()})),l=Y.useRef(null),c=Y.useRef(!1),h=Y.useRef(null),d=Y.useRef(null),u=Y.useRef(null),n=Y.useRef({world:new ie,projection:new ie,width:0,height:0}),x=Y.useRef(0),m=Y.useRef(a);m.current=a;const p=Y.useRef(null),f=(y,_)=>{_&&console.warn("[PathTrace]",y,_),h.current=y,c.current=!1,X({phase:"fallback",note:y,rasterVisible:!0}),s().invalidate()};Y.useLayoutEffect(()=>{const y=i.current;y.invalidate(performance.now()),X({phase:"building",progress:0,sampleCap:y.sampleCap,note:null,rasterVisible:!0});const _=r.getContext();if(!(_ instanceof WebGL2RenderingContext)||!r.extensions.get("EXT_color_buffer_float"))return f("Path tracing needs WebGL 2 float render targets"),()=>je();let I,R=null;const A=new sr;try{I=new ns(r),I.renderToCanvas=!1,I.rasterizeScene=!1,I.renderDelay=0,I.minSamples=1,I.fadeDuration=0,I.dynamicLowRes=!1,I.bounces=6,I.transmissiveBounces=4,I.filterGlossyFactor=.5,I.tiles.set(2,2);const E=r.getPixelRatio();I.renderScale=Math.min(1,ks/E),R=Ls(r),A.environment=R.texture,A.environmentIntensity=Ns,A.background=null}catch(E){return R==null||R.dispose(),f("Path tracer could not start",E),()=>je()}l.current=I;const M=Ws();u.current={quad:new be(M),material:M};const T=new Es;let S=null,F=!1,k=null;const Q=()=>new Promise(E=>setTimeout(E,0)),O=E=>{const P=p.current;if(!P||!c.current)return;const z=se.getState(),j=Gt(P.ranges.keys(),z.objects,z.selectedIds,z.highlightedId,$t,jt);if(P.palette&&j.key===P.palette.key){Me(j);return}const oe=qt(P.vertices,P.ranges,j);I._pathTracer.material.materialIndexAttribute.updateFrom(new W(oe,1,!1)),I._materials=j.materials,I.updateMaterials(),Me(P.palette),P.palette=j,y.invalidate(performance.now(),{immediate:!0})},H=async(E,P)=>{var dt;const z=T.start(P),j=()=>F||!T.isCurrent(z);c.current=!1,h.current=null,y.invalidate(performance.now());const oe=se.getState(),{triangles:de,vertices:xr}=gr(E);if(de===0){T.finish(z,!1),p.current={key:P,ranges:new Map,vertices:0,palette:null},X({phase:"waiting",note:null,triangles:0,rasterVisible:!0});return}const nt=Ts(de,xr,o);if(nt.reason){T.finish(z,!1),p.current={key:P,ranges:new Map,vertices:0,palette:null},f(nt.reason),X({triangles:de});return}X({phase:"building",progress:0,note:null,triangles:de,samples:0,samplesPerSecond:null});const lt=la(oe.objects);lt&&E.push(As(lt,oe.upAxis));const br=ca(oe.upAxis),Z=await Ss(E,{pause:Q,isCancelled:j,onProgress:G=>X({progress:G*.2})});if(!Z||j())return;S==null||S();const yr=performance.now();let ct;try{const G=ps(Z.geometry,{strategy:Z.triangles>Os?ua:Jt,maxLeafTris:1,indirect:!0,onProgress:Tr=>{j()||X({progress:.2+Tr*.75})}});S=G.cancel,ct=await G.promise}catch(G){j()||(T.fail(z,!1),f("BVH build failed",G));return}const ut=performance.now()-yr;if(j())return;const Ge=se.getState(),De=Gt(Z.ranges.keys(),Ge.objects,Ge.selectedIds,Ge.highlightedId,$t,jt);Z.geometry.setAttribute("materialIndex",new W(qt(Z.vertices,Z.ranges,De),1,!1));let ft=0,ht=0;try{for(;_.getError()!==_.NO_ERROR;);ft=performance.now(),A.environmentRotation.x=br,I._updateFromResults(A,s().camera,{materials:De.materials,geometry:Z.geometry,bvh:ct,bvhChanged:!0}),ht=performance.now()-ft;const G=_.getError();if(G!==_.NO_ERROR)throw new Error(G===_.OUT_OF_MEMORY?"GPU out of memory":`WebGL error 0x${G.toString(16)}`)}catch(G){Me(De),T.fail(z,!0),f(G instanceof Error&&G.message==="GPU out of memory"?"Not enough GPU memory to path trace this model":"Path tracing failed on this GPU",G);return}for(const G of["normal","tangent","uv","color","materialIndex"])Z.geometry.deleteAttribute(G);T.finish(z,!0),Me(((dt=p.current)==null?void 0:dt.palette)??null),p.current={key:P,ranges:Z.ranges,vertices:Z.vertices,palette:De},c.current=!0,y.invalidate(performance.now()),console.info(`[PathTrace] ${Z.triangles.toLocaleString()} triangles, BVH ${ut.toFixed(0)} ms (worker), upload ${ht.toFixed(0)} ms`),X({phase:"waiting",progress:1,buildMs:ut,note:null})},B=()=>{if(k=null,F)return;const E=se.getState();if(E.loading)return;const P=na(),z=gs(E.objects,it,oe=>{var de;return oa(oe,(P==null?void 0:P.committedMatrix(oe))??((de=E.objects[oe])==null?void 0:de.matrix))}),j=Ps(z,E.modelToken,E.upAxis);switch(T.check(j)){case"build":H(z,j);break;case"wait":break;case"restore":if(S==null||S(),S=null,!T.settledIsInstalled){H(z,j);break}c.current=!0,X({phase:"waiting",progress:1,note:null}),y.invalidate(performance.now()),O();break;case"materials":!c.current&&T.settledIsInstalled&&(c.current=!0,y.invalidate(performance.now())),O();break}},$=()=>{k&&clearTimeout(k),k=setTimeout(B,zs)};let U=0;const ee=()=>{U||(U=requestAnimationFrame(()=>{U=0,F||O()}))},le=se.subscribe((E,P)=>{const z=Ds(E,P);z==="check"?$():z==="highlight"&&ee()}),Ue=Kr($),Te=Zr($),Ve=Jr(()=>{c.current=!1,$()});B();const Pe=()=>f("WebGL context lost: showing the rasterized view");return r.domElement.addEventListener("webglcontextlost",Pe),()=>{var E,P,z;F=!0,T.cancel(),le(),Ue(),Te(),Ve(),k&&clearTimeout(k),U&&cancelAnimationFrame(U),r.domElement.removeEventListener("webglcontextlost",Pe),S==null||S(),Hs(I),R==null||R.dispose(),Me(((E=p.current)==null?void 0:E.palette)??null),p.current=null,l.current=null,c.current=!1,(P=u.current)==null||P.quad.dispose(),(z=u.current)==null||z.material.dispose(),u.current=null,je()}},[r,o]),Y.useLayoutEffect(()=>(e(!0),()=>e(!1)),[e]);const g=se(y=>y.measurementMode),v=se(y=>y.geometryAnalysisMode),b=se(y=>y.showExplodeLines&&y.explodeVectors!==null),w=ea(),C=se(y=>y.loading),N=Y.useSyncExternalStore(ta,()=>ra().axis!==null,()=>!1);return Y.useEffect(()=>{d.current=g?"Measuring: path tracing paused":v?"Analysing geometry: path tracing paused":N?"Section cut: path tracing paused":b?"Explode lines: path tracing paused":w?"Colored faces: path tracing paused":C?"Loading model":null,i.current.invalidate(performance.now())},[g,v,N,b,w,C]),Y.useEffect(()=>{const y=()=>{document.hidden?X({phase:"paused"}):s().invalidate()};return document.addEventListener("visibilitychange",y),()=>document.removeEventListener("visibilitychange",y)},[s]),aa((y,_)=>{const I=i.current,R=l.current,A=performance.now(),M=y.camera,T=n.current,{width:S,height:F}=y.size;(!Yt(M.matrixWorld,T.world)||!Yt(M.projectionMatrix,T.projection)||S!==T.width||F!==T.height)&&(T.world.copy(M.matrixWorld),T.projection.copy(M.projectionMatrix),T.width=S,T.height=F,I.invalidate(A));const k=h.current??d.current,Q={now:A,ready:c.current&&!!R,blocked:!!k,hidden:typeof document<"u"&&document.hidden,samples:(R==null?void 0:R.samples)??0},O=I.decide(Q);if(ds(O,Q)&&y.invalidate(),O==="raster"||!R){m.current(_),A-x.current>Je?(x.current=A,h.current?X({phase:"fallback",note:h.current,rasterVisible:!0}):d.current?X({phase:"blocked",note:d.current,rasterVisible:!0}):c.current&&X({phase:"waiting",note:null,samples:0,samplesPerSecond:null,rasterVisible:!0})):(h.current||d.current||c.current)&&y.invalidate();return}const H=(U,ee)=>{const le=u.current;if(!le||U<=0)return;const{quad:Ue,material:Te}=le;Te.map=R.target.texture,Te.uniforms.sigma.value=ms(U),Te.opacity=ee,Te.blending=ee<1?or:xe;const Ve=r.toneMapping,Pe=r.autoClear;r.toneMapping=fa,r.autoClear=!1,r.setRenderTarget(null),Ue.render(r),r.toneMapping=Ve,r.autoClear=Pe};if(O==="present"){const U=R.samples,ee=Ut(U);ee<1&&m.current(_),H(U,ee),A-x.current>Je?(x.current=A,X({phase:document.hidden?"paused":"converged",samples:U,rasterVisible:ee<1})):y.invalidate();return}I.consumeReset()&&R.updateCamera();try{R.renderSample()}catch(U){f("Path tracing failed on this GPU",U),m.current(_);return}const B=R.samples,$=Ut(B);$<1&&m.current(_),H(B,$),A-x.current>Je&&(x.current=A,X({phase:"refining",samples:B,samplesPerSecond:I.samplesPerSecond(B),note:null,rasterVisible:$<1}))},2),null};export{Gs as default};
