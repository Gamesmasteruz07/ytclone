// HEADER
document.addEventListener("DOMContentLoaded", () => {
    fetch("menu.html")
        .then(response => {
            if (!response.ok) {
                throw new Error(`menu.html yuklanmadi: ${response.status}`);
            }

            return response.text();
        })
        .then(data => {
            const likePage = new DOMParser().parseFromString(data, "text/html");
            const header = likePage.getElementsByClassName("header")[0];
            const nav = likePage.getElementsByClassName("nav")[0];
            const telefonhead = likePage.getElementsByClassName("telefon-head")[0];
            const telefonfooter = likePage.getElementsByClassName("telefon-footer")[0];

            if (header) {
                document.getElementsByClassName("header")[0].innerHTML = header.innerHTML;
            }
            if (nav) {
                document.getElementsByClassName("nav")[0].innerHTML = nav.innerHTML;
            }
            if (telefonhead) {
                document.getElementsByClassName("telefon-head")[0].innerHTML = telefonhead.innerHTML;
            }
            if (telefonfooter) {
                document.getElementsByClassName("telefon-footer")[0].innerHTML = telefonfooter.innerHTML;
            }
                const menuButton = document.querySelector(".menu-but");
                const menuopen = document.querySelector(".nav");
                menuButton.addEventListener('click', () => {
                    if (menuopen.style.display === 'grid'){
                        menuopen.style.display = 'none';
                    }
                    else {
                        menuopen.style.display = 'grid';
                    }
                });
        })
        .catch(error => console.error(error));
});

// VIDEO
const params = new URLSearchParams(window.location.search);
const rawId = Number.parseInt(params.get("id"));
const id = Number.isNaN(rawId) ? 1 : rawId;
const assetUrl = path => new URL(
    path.split("/").map(encodeURIComponent).join("/"),
    new URL("../", window.location.href)
).href;

// VIDEO AND SHORTS
Promise.all([
    fetch("../json/video.json").then(res => res.json()),
    fetch("../json/shorts.json").then(res => res.json())
])
.then(([videos, shorts]) => {

    const content = document.querySelector("#home-content");
    if (!content) {
        return;
    }

    const videoList = Object.entries(videos);
    const shortsList = Object.entries(shorts);

    videoList.sort(() => Math.random() - 0.5);
    shortsList.sort(() => Math.random() - 0.5);

    const getHomeLayout = () => {
        if (window.matchMedia("(min-width: 2561px)").matches) {
            return { videosPerRow: 10, shortsPerRow: 8 };
        }
        if (window.matchMedia("(min-width: 1025px)").matches) {
            return { videosPerRow: 3, shortsPerRow: 5 };
        }
        if (window.matchMedia("(min-width: 801px)").matches) {
            return { videosPerRow: 4, shortsPerRow: 3 };
        }
        return { videosPerRow: 2, shortsPerRow: 4 };
    };

    let renderedLayout = "";
    const renderHomeContent = () => {
        const layout = getHomeLayout();
        const layoutKey = `${layout.videosPerRow}:${layout.shortsPerRow}`;
        if (layoutKey === renderedLayout) {
            return;
        }
        renderedLayout = layoutKey;
        content.replaceChildren();

        let v = 0;
        let s = 0;

        while (v < videoList.length || s < shortsList.length) {
            // VIDEO BOX
            if (v < videoList.length) {
                const videoBox = document.createElement("div");
                videoBox.className = "video-box";
                videoBox.style.setProperty("--video-columns", layout.videosPerRow);

                for (let i = 0; i < layout.videosPerRow && v < videoList.length; i++) {
                    const [id, video] = videoList[v++];

                    videoBox.innerHTML += `
                        <div class="video">
                            <a href="video.html?id=${id}">
                                <video class="thum" src="${assetUrl(video.video)}" poster="${video.videoImg ? assetUrl(video.videoImg) : ""}"></video>
                                <div class="inf">
                                    <span class="blog-inf">
                                        <img class="blog-profil bloger-img" src="${assetUrl(video.img)}">
                                        <span class="topic"><h2>${video.title}</h2></span>
                                    </span>
                                    <span class="video-inf">
                                        <p class="blog-name">${video.name}</p>
                                        <p class="view">${video.inf}</p>
                                    </span>
                                </div>
                            </a>
                        </div>
                    `;
                }

                content.appendChild(videoBox);
            }

            // SHORTS BOX
            if (s < shortsList.length) {
                const shortsBox = document.createElement("div");
                shortsBox.className = "shorts-box";

                shortsBox.innerHTML = `
                <div class="shorts-icon">
                    <div class="shorts-svg">
                        <svg class="svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" focusable="false" aria-hidden="true" style="pointer-events: none; display: inherit;">
                            <path d="m19.45,3.88c1.12,1.82.48,4.15-1.42,5.22l-1.32.74.94.41c1.36.58,2.27,1.85,2.35,3.27.08,1.43-.68,2.77-1.97,3.49l-8,4.47c-1.91,1.06-4.35.46-5.48-1.35-1.12-1.82-.48-4.15,1.42-5.22l1.33-.74-.94-.41c-1.36-.58-2.27-1.85-2.35-3.27-.08-1.43.68-2.77,1.97-3.49l8-4.47c1.91-1.06,4.35-.46,5.48,1.35Z" fill="#f03"></path>
                            <path d="m10,15l5-3-5-3v6Z" fill="#fff"></path>
                        </svg>
                    </div>
                    <div class="shorts-title"><h2>Shorts</h2></div>
                </div>

                <div class="shorts-container"></div>
            `;

                const container = shortsBox.querySelector(".shorts-container");
                container.style.setProperty("--shorts-columns", layout.shortsPerRow);

                for (let i = 0; i < layout.shortsPerRow && s < shortsList.length; i++) {
                    const [id, short] = shortsList[s++];

                    container.innerHTML += `
                    <div class="shorts-card">
                        <a href="shorts.html?id=${id}">
                            <div class="shortsimg"><img src="${assetUrl(short.videoImg)}"></div>
                            <div class="shorts-information">
                                <h3 id="title">${short.title}</h3>
                                <p>${short.inf}</p>
                            </div>
                        </a>
                    </div>
                `;
                }

                content.appendChild(shortsBox);
            }
        }
    };

    renderHomeContent();
    window.addEventListener("resize", renderHomeContent);
});

// VIDEO DATA
Promise.all([
    fetch("../json/video.json").then(res => res.json()),
    fetch("../json/shorts.json").then(res => res.json())
])
.then(([videos, shorts]) => {
    const video = videos[id] ?? null;
    const short = shorts[id] ?? null;
    const mainVideoPlayer = document.querySelector(".video-player");
    const mainVideoRoot = mainVideoPlayer ?? document;

    const videoElement = document.querySelector("#video");
    if (videoElement && video) {
        videoElement.src = assetUrl(video.video);
        if (video.videoImg) {
            videoElement.poster = assetUrl(video.videoImg);
        }
    }

    const shortsElement = document.querySelector("#shorts-video");
    if (shortsElement && short) {
        shortsElement.src = assetUrl(short.video);
        if (short.videoImg) {
            shortsElement.poster = assetUrl(short.videoImg);
        }
    }

    const title = document.querySelector("#shorts-title, .video-title");
    if (title) {
        title.textContent = video?.title ?? short?.title ?? "";
    }

    const blogProfile = mainVideoRoot.querySelector(".blog-profil");
    if (blogProfile) {
        const profileImage = video?.img ?? short?.img;
        blogProfile.src = profileImage ? assetUrl(profileImage) : "";
    }

    const blogName = mainVideoRoot.querySelector(".blog-name");
    if (blogName) {
        blogName.textContent = video?.name ?? short?.name ?? "";
    }
    const channelHandle = mainVideoRoot.querySelector(".name");
    if (channelHandle) {
        channelHandle.textContent = video?.$name ?? short?.$name ?? "";
    }
    const obuna = mainVideoRoot.querySelector(".obunalar");
    if (obuna && video) {
        obuna.textContent = video.obuna;
    }

    const videoInf = mainVideoRoot.querySelector(".descriptions .video-inf");
    if (videoInf) {
        videoInf.textContent = video?.inf ?? short?.inf ?? "";
    }

    const videoInfor = mainVideoRoot.querySelector(".descriptions .video-information");
    if (videoInfor) {
        videoInfor.textContent = video?.information ?? short?.information ?? "";
    }

    const like = mainVideoRoot.querySelector("#like");
    if (like) {
        like.textContent = video?.like ?? short?.like ?? "";
    }

    const coment = mainVideoRoot.querySelector(".coment");
    if (coment) {
        coment.textContent = video?.coment ?? short?.coment ?? "";
    }

    const share = mainVideoRoot.querySelector(".share");
    if (share) {
        share.textContent = video?.share ?? short?.share ?? "";
    }

    const shortsProfil = mainVideoRoot.querySelector(".shorts-profile img");
    if (shortsProfil) {
        const shortsProfileImage = video?.shortsimg ?? short?.shortsimg;
        shortsProfil.src = shortsProfileImage ? assetUrl(shortsProfileImage) : "";
    }

    const remix = mainVideoRoot.querySelector(".remix");
    if (remix) {
        remix.textContent = video?.remix ?? short?.remix ?? "";
    }

    const prev = document.querySelector("#prev");
    const next = document.querySelector("#next");

    const shortsIds = Object.keys(shorts).map(Number);

    function randomShortId() {
        const availableIds = shortsIds.filter(shortId => shortId !== id);

        return availableIds[
            Math.floor(Math.random() * availableIds.length)
        ];
    }

    if (prev) {
        prev.href = `?id=${randomShortId()}`;
    }

    if (next) {
        next.href = `?id=${randomShortId()}`;
    }

    const subs = document.querySelector(".subs");
    if (subs) {
        subs.addEventListener("click", () => {
            const subscribed = subs.classList.toggle("subscribed");
            subs.textContent = subscribed ? "Subscribed" : "Subscribe";
        });
    }

    const likeButton = document.querySelector(".like-button");
    if (likeButton) {
        likeButton.addEventListener("click", () => {
            likeButton.classList.toggle("active");
        });
    }

    const shareButton = document.querySelector(".share-button");
    if (shareButton) {
        shareButton.addEventListener("click", async () => {
            const shareData = { title: short?.title ?? document.title, url: window.location.href };
            if (navigator.share) {
                await navigator.share(shareData).catch(() => {});
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(window.location.href);
                shareButton.classList.add("active");
                setTimeout(() => shareButton.classList.remove("active"), 700);
            }
        });
    }

    if (shortsElement && short) {
        shortsElement.volume = 1;
        shortsElement.addEventListener("click", () => {
            if (shortsElement.controls) {
                return;
            }
            if (shortsElement.paused) {
                shortsElement.play().catch(() => {
                    shortsElement.controls = true;
                });
            } else {
                shortsElement.pause();
            }
        });
        shortsElement.play().catch(() => {
            shortsElement.controls = true;
        });
    }

    if (prev && next) {
        document.addEventListener("keydown", (e) => {
            if (e.key === "ArrowUp") {
                prev.click();
            } else if (e.key === "ArrowDown") {
                next.click();
            }
        });

        document.addEventListener("wheel", (e) => {
            if (e.deltaY < 0) {
                prev.click();
            } else if (e.deltaY > 0) {
                next.click();
            }
        }, { passive: true });

        let startY = 0;
        document.addEventListener("touchstart", (e) => {
            startY = e.touches[0].clientY;
        }, { passive: true });


        document.addEventListener("touchend", (e) => {
            const endY = e.changedTouches[0].clientY;
            const deltaY = endY - startY;
            if (deltaY < -80) {
                next.click();
            } else if (deltaY > 80) {
                prev.click();
            }
        }, { passive: true });
    }
});



fetch("http://127.0.0.1:8080/api/videos")
  .then(response => response.json())    
  .then(data => {
    console.log(data.videos);
  })
  .catch(error => {
    console.error("Xato:", error);
  });
